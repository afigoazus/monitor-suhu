import { Metadata } from 'next';
import React from 'react';
import '../global.css'

// interface SimpleLayoutProps {
//     children: React.ReactNode;
// }

export const metadata = {
    title: 'Auth | Monitor Suhu',
    description: 'Silahkan login terlebih dahulu'
};

export default function SimpleLayout({ children }) {
    return <React.Fragment>{children}</React.Fragment>;
}
