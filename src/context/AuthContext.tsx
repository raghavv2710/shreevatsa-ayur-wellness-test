// src/context/AuthContext.tsx
'use client';

import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp, onSnapshot, updateDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import type { AppUser } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import type { CheckoutFormData } from '@/components/checkout/CheckoutForm';

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  signup: (email: string, password: string, displayName?: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  sendResetEmail: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserShippingInfo: (shippingInfo: CheckoutFormData) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);

      if (!firebaseUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      const userRef = doc(db, 'users', firebaseUser.uid);
      
      const unsubUserDoc = onSnapshot(userRef, (docSnap) => {
        if (!docSnap.exists()) {
          // This case is unlikely if signup logic is correct, but good to have
          setDoc(userRef, {
            uid: firebaseUser.uid,
            email: firebaseUser.email ?? null,
            displayName: firebaseUser.displayName ?? null,
            photoURL: firebaseUser.photoURL ?? null,
            createdAt: serverTimestamp(),
          });
        }
        
        const data = docSnap.exists() ? docSnap.data() : null;
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email ?? null,
          displayName: data?.displayName ?? firebaseUser.displayName ?? null,
          photoURL: data?.photoURL ?? firebaseUser.photoURL ?? null,
          ...data,
        } as AppUser);
        setLoading(false);
      });

      return () => unsubUserDoc();
    });

    return () => unsubAuth();
  }, []);

  const signup = async (email: string, password: string, displayName?: string) => {
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      const fbUser: FirebaseUser = userCred.user;

      if (displayName) {
        await updateProfile(fbUser, { displayName });
      }

      const userRef = doc(db, 'users', fbUser.uid);
      await setDoc(
        userRef,
        {
          uid: fbUser.uid,
          email: fbUser.email ?? null,
          displayName: displayName ?? fbUser.displayName ?? null,
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );

      toast({ title: 'Account created', description: 'Your account was created successfully.' });
    } catch (err: any) {
      console.error('Signup error', err);
      toast({
        title: 'Registration failed',
        description: err.message || 'Please try again',
        variant: 'destructive',
      });
      throw err;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: 'Signed in', description: 'Welcome back!' });
    } catch (err: any) {
      console.error('Login error', err);
      toast({
        title: 'Login failed',
        description: err.message || 'Please check your credentials and try again',
        variant: 'destructive',
      });
      throw err;
    }
  };

  const sendResetEmail = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
      toast({ title: 'Reset email sent', description: 'Check your inbox for instructions.' });
    } catch (err: any) {
      console.error('Reset email error', err);
      toast({
        title: 'Error',
        description: err.message || 'Unable to send reset email.',
        variant: 'destructive',
      });
      throw err;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      toast({ title: 'Logged out', description: 'You have been signed out.' });
    } catch (err) {
      console.error('Logout error', err);
      toast({
        title: 'Logout failed',
        description: 'Please try again.',
        variant: 'destructive',
      });
      throw err;
    }
  };

  const updateUserShippingInfo = async (shippingInfo: CheckoutFormData) => {
    if (!user) {
      throw new Error("User must be logged in to update shipping info.");
    }
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        displayName: shippingInfo.name, // Update displayName as well
        phone: shippingInfo.phone,
        address: shippingInfo.address,
        city: shippingInfo.city,
        state: shippingInfo.state,
        pincode: shippingInfo.pincode,
      });
    } catch (error: any) {
      console.error("Error updating shipping info:", error);
      toast({
        title: 'Update Failed',
        description: "Could not save your shipping details. Please try again.",
        variant: 'destructive',
      });
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, sendResetEmail, logout, updateUserShippingInfo }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
