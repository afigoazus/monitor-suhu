'use client';

import { User } from '@/types/user';
import { useEffect, useState } from 'react';
import UserTable from './components/UserTable';
import { Button } from 'primereact/button';

const UserPage = () => {
    const [dialog, setDialog] = useState<'add' | 'edit' | 'delete' | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [selectedMesin, setSelectedMesin] = useState<User | null>(null);

    const fetchUser = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/users');
            const json = await res.json();

            setUsers(json.data);
        } catch (err) {
            console.error(`Failed to fetch: ${err}`);
        } finally {
            setIsLoading(false);
        }
    };

    const openDialog = (mode: 'add' | 'edit' | 'delete', user?: User) => {
        setDialog(mode);
        setSelectedMesin(user ?? null);
    };

    const closeDialog = () => {
        setDialog(null);
        setSelectedMesin(null);
    };

    useEffect(() => {
        fetchUser();
    }, []);
    return (
        <div className="card">
            <h3 className="text-xl font-semibold">Master User</h3>

            <div className="flex justify-content-end my-3">
                <Button label="Tambah User" icon="pi pi-plus" className="text-sm" onClick={() => openDialog('add')} />
            </div>

            <UserTable data={users} loading={isLoading} onEdit={(user) => openDialog('edit', user)} onDelete={(user) => openDialog('delete', user)} />
        </div>
    );
};

export default UserPage;
