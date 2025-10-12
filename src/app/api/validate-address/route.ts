import { NextResponse } from 'next/server';
import type { CheckoutFormData } from '@/lib/types';

export async function POST(request: Request) {
  try {
    const addressData: CheckoutFormData = await request.json();
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
      throw new Error('Google Maps API key is not configured.');
    }

    const response = await fetch(
      `https://addressvalidation.googleapis.com/v1:validateAddress?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          address: {
            regionCode: 'IN', // India
            locality: addressData.city,
            postalCode: addressData.pincode,
            addressLines: [addressData.address],
            administrativeArea: addressData.state,
          },
        }),
      }
    );

    if (!response.ok) {
        const errorBody = await response.json();
        console.error('Address Validation API Error:', errorBody);
        throw new Error(errorBody.error?.message || 'Failed to validate address.');
    }
    
    const data = await response.json();
    const result = data.result || {};
    const verdict = result.verdict || {};

    if (verdict.validationGranularity === 'PREMISE' || verdict.validationGranularity === 'SUB_PREMISE') {
        if (!verdict.hasUnconfirmedComponents) {
             return NextResponse.json({ isValid: true, message: 'Address is valid and deliverable.' });
        }
    }

    let validationMessage = 'Address could not be fully confirmed. Please check the details.';
    if (verdict.hasInferredComponents) {
        validationMessage = 'Address seems valid, but we had to infer some details. Please confirm accuracy.';
    }
    if (verdict.hasReplacedComponents) {
        validationMessage = 'Address was corrected. Please review and resubmit if necessary.';
    }

    const missingComponents = result.address?.missingComponentTypes || [];
    if (missingComponents.length > 0) {
        validationMessage = `Address is incomplete. Missing: ${missingComponents.join(', ')}.`;
    }

    return NextResponse.json({ isValid: false, message: validationMessage }, { status: 400 });

  } catch (error: any) {
    console.error('Validate Address Route Error:', error);
    return NextResponse.json(
      { isValid: false, message: error.message || 'An unexpected error occurred during address validation.' },
      { status: 500 }
    );
  }
}
