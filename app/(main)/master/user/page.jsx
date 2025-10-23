'use client';

// import { User } from '@/types/user';
import { useEffect, useRef, useState } from 'react';
import { Button } from 'primereact/button';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Dropdown } from 'primereact/dropdown';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import UserDialogForm from './components/UserDialogForm';
import ToastNotifier from '../../../components/ToastNotifier';

const UserPage = () => {
    const toastRef = useRef(null);
    const isInitialLoad = useRef(true);

    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedUsers, setSelectedUsers] = useState(null);

    const [filterQuery, setFilterQuery] = useState('');

    const [errorMessages, setErrorMessages] = useState(null);
    const [addDialog, setAddDialog] = useState(false);
    const [editDialog, setEditDialog] = useState(false);
    const [deleteDialog, setDeleteDialog] = useState(false);
    const [dialogMode, setDialogMode] = useState(null);

    const [totalItems, setTotalItems] = useState(0);
    const [lazyParams, setLazyParams] = useState({
        first: 0,
        rows: 10,
        page: 1
    });

    const fetchUser = async () => {
        setIsLoading(true);

        const page = lazyParams.page;
        const limit = lazyParams.rows;
        const searchQuery = encodeURIComponent(filterQuery);
        try {
            const res = await fetch(`/api/users?page=${page}&limit=${limit}&search=${searchQuery}`);
            const response = await res.json();

            if (response && response.status === '00' && response.meta) {
                if (isInitialLoad.current) {
                    toastRef.current?.showToast(response.status, response.message);

                    isInitialLoad.current = false;
                }
                setUsers(response.users);
                setTotalItems(response.meta.totalItems);
            } else {
                toastRef.current?.showToast(response.status, response.message);
                setUsers([]);
                setTotalItems(0);
            }
        } catch (err) {
            console.error(`Failed to fetch: ${err}`);
            setUsers([]);
            toastRef.current?.showToast('GAGAL', 'Gagal memuat data user.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (data) => {
        setErrorMessages(null);
        if (dialogMode === 'add') {
            const res = await fetch('/api/users', {
                method: 'POST',
                body: JSON.stringify(data)
            });

            console.log(res);

            if (!res.ok) {
                if (res.status === 400) {
                    setErrorMessages(responseBody.errors[0].message);
                } else {
                    setErrorMessages('Gagal menambahkan data user baru.');
                }
                return;

                // const errorData = await res.json().catch(() => ({ message: 'Gagal menambahkan data user' }));
                // throw new Error(errorData.message);
            }

            const responseBody = await res.json();
            // const responseBody = json.data;

            if (responseBody && responseBody.status == '00') {
                toastRef.current?.showToast(responseBody.status, responseBody.message);
                const updated = responseBody.user;
                setUsers((prev) => [...prev, updated]);
            } else {
                toastRef.current?.showToast(responseBody.status, responseBody.message);
            }
        } else if (dialogMode === 'edit' && selectedUsers) {
            const res = await fetch(`/api/users/${selectedUsers.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({ message: 'Gagal memperbarui data user' }));
                throw new Error(errorData.message);
            }

            const json = await res.json();
            const responseBody = json.data;

            console.log(`responseBody: ${JSON.stringify(responseBody)}`);

            if (responseBody && responseBody.status == '00') {
                toastRef.current?.showToast(responseBody.status, responseBody.message);
                const updated = responseBody.user;
                setUsers((prev) => prev.map((user) => (user.id === updated.id ? updated : user)));
            } else {
                toastRef.current?.showToast(responseBody.status, responseBody.message);
            }
        }

        setDialogMode(null);
        setSelectedUsers(null);
    };

    const add = async (e) => {
        e.preventDefault();
    };

    useEffect(() => {
        fetchUser();
    }, [lazyParams]);

    // debounce filter input
    useEffect(() => {
        const timer = setTimeout(() => {
            setLazyParams((prev) => ({
                ...prev,
                first: 0,
                page: 1
            }));
        }, 500);
        return () => clearTimeout(timer);
    }, [filterQuery]);

    return (
        <div className="card">
            <h3 className="text-xl font-semibold">Master User</h3>

            <div className="flex flex-column gap-2 md:flex-row md:justify-content-between md:gap-6 my-3">
                <InputText type="text" placeholder="Cari berdasarkan nama atau email..." value={filterQuery} onChange={(e) => setFilterQuery(e.target.value)} className="w-full" />

                <Button
                    label="Tambah User"
                    icon="pi pi-plus"
                    className="text-sm"
                    onClick={() => {
                        setAddDialog(true), setDialogMode('add');
                        setSelectedUsers(null);
                    }}
                />
            </div>

            <DataTable
                size="small"
                className="text-sm"
                value={users}
                paginator
                rows={lazyParams.rows}
                rowsPerPageOptions={[10, 25, 50]}
                lazy
                totalRecords={totalItems}
                first={lazyParams.first}
                onPage={(event) =>
                    setLazyParams({
                        rows: event.rows,
                        first: event.first,
                        page: event.page + 1
                    })
                }
                loading={isLoading}
                scrollable
            >
                <Column field="name" header="Nama" filter />
                <Column field="email" header="Email" />
                <Column field="role" header="Role" />
                <Column
                    header="Aksi"
                    body={(row) => (
                        <div className="flex gap-2">
                            <Button
                                icon="pi pi-pencil text-sm"
                                size="small"
                                severity="warning"
                                onClick={() => {
                                    setSelectedUsers(row);
                                    setDialogMode('edit');
                                }}
                            />
                            <Button
                                icon="pi pi-trash text-sm"
                                size="small"
                                severity="danger"
                                onClick={() => {
                                    confirmDialog({
                                        message: `Yakin ingin menghapus user ${row.name}`,
                                        header: 'Konfirmasi Hapus',
                                        icon: 'pi pi-exclamation-triangle',
                                        acceptLabel: 'Hapus',
                                        rejectLabel: 'Batal',
                                        acceptClassName: 'p-button-danger',
                                        accept: async () => {
                                            try {
                                                console.log(row.id);
                                                const res = await fetch(`/api/users/${row.id}`, {
                                                    method: 'DELETE'
                                                });

                                                toastRef.current?.showToast(res.ok ? '00' : 'error', res.ok ? `User ${row.name} berhasil dihapus` : 'Gagal menghapus user');

                                                if (!res.ok) throw new Error('Gagal menghapus user');

                                                setUsers((prev) => prev.filter((item) => item.id !== row.id));
                                            } catch (error) {
                                                console.error(error);
                                            }
                                        }
                                    });
                                }}
                            />
                        </div>
                    )}
                    style={{ width: '150px' }}
                />
            </DataTable>

            <ConfirmDialog />

            <UserDialogForm
                visible={dialogMode != null}
                mode={dialogMode}
                initialData={selectedUsers}
                errors={errorMessages}
                onHide={() => {
                    setDialogMode(null);
                    setSelectedUsers(null);
                    setErrorMessages(null);
                }}
                onSubmit={handleSubmit}
            />

            <ToastNotifier ref={toastRef} />
        </div>
    );
};

export default UserPage;
