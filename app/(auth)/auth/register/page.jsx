/* eslint-disable @next/next/no-img-element */
'use client';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import React, { useState } from 'react';
// import '@/styles/gradient.css';
import '../../../../styles/gradient.css';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input } from 'postcss';

const LoginPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password.length < 8) {
            setError('Password minimal harus 8 karakter');
            return;
        }

        setIsLoading(true);

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, email, password }),
                credentials: 'include'
            });

            const respondData = await res.json();

            if (!res.ok) {
                throw new Error(respondData.message || 'Terjadi Kesalahan');
            }

            console.log('Login berhasil', respondData.data);

            router.push('/');
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex justify-content-center align-items-center">
            <div className="animated-gradient-bg">
                <div className="card w-10 h-full md:min-h-auto">
                    <div className="grid h-full">
                        <div className="col-12 md:col-6 flex flex-col justify-center h-full px-4">
                            <div>
                                <h3 className="text-2xl text-center font-semibold mb-5">{process.env.NEXT_PUBLIC_APP_NAME}</h3>

                                <form className="grid" onSubmit={handleSubmit}>
                                    <div className="col-12">
                                        <label htmlFor="name">Nama</label>
                                        <InputText type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full mt-3" />
                                    </div>
                                    <div className="col-12">
                                        <label htmlFor="email">Email</label>
                                        <InputText type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mt-3" />
                                    </div>
                                    <div className="col-12">
                                        <label htmlFor="password">Password</label>
                                        <Password type="password" value={password} onChange={(e) => setPassword(e.target.value)} min={8} className="w-full mt-3" inputClassName="w-full" feedback={false} toggleMask />
                                    </div>

                                    <div className="col-12 mt-3">
                                        <Button label="Daftar" type="submit" disabled={isLoading || email.trim() === '' || password.trim() === ''} className="w-full" />
                                        {error && <p className="text-red-500 text-center mt-2">{error}</p>}
                                    </div>
                                </form>

                                <div>
                                    <p className="text-center font-medium">
                                        Sudah punya akun? <Link href={'/auth/login'}>Masuk</Link>
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="hidden md:block md:col-6 h-full my-auto">
                            <img src="https://api.minio.jatimprov.go.id/kominfo-jatim/images/e1a81661-d82b-4775-af7a-aaa72616961f.jpg" className="w-full h-full object-cover" alt="cover" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
