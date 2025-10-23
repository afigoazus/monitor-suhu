'use client';

import { lazy, useEffect, useRef, useState } from 'react';
import { Button } from 'primereact/button';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import MesinDialogForm from './components/MesinDialogForm';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import ToastNotifier from '../../../components/ToastNotifier';
import { InputText } from 'primereact/inputtext';

const MesinPage = () => {
    const toastRef = useRef(null);
    const isInitialLoad = useRef(true);
    // const [addDialog, setAddDialog] = useState(false);
    // const [editDialog, setEditDialog] = useState(false);
    // const [deleteDialog, setDeleteDialog] = useState(false);

    const [filterQuery, setFilterQuery] = useState('');

    const [mesin, setMesin] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedMesin, setSelectedMesin] = useState(null);
    const [dialogMode, setDialogMode] = useState(null);
    const [errorMessages, setErrorMessages] = useState(null);

    const [totalItems, setTotalItems] = useState(0);
    const [lazyParams, setLazyParams] = useState({
        first: 0,
        rows: 10,
        page: 1
    });

    // const [input, setInput] = useState({});

    const fetchMesin = async () => {
        setIsLoading(true);

        const page = lazyParams.page;
        const limit = lazyParams.rows;

        const searchQuery = encodeURIComponent(filterQuery);
        try {
            const res = await fetch(`/api/mesin?page=${page}&limit=${limit}&search=${searchQuery}`);
            const response = await res.json();
            // const body = json.data || json;

            if (response && response.status === '00' && response.meta) {
                if (isInitialLoad.current) {
                    toastRef.current?.showToast(response.status, response.message);

                    isInitialLoad.current = false;
                }
                setMesin(response.master_mesin);
                setTotalItems(response.meta.totalItems);
            } else {
                toastRef.current?.showToast(response.status, response.message);
                setMesin([]);
                setTotalItems(0);
            }
        } catch (err) {
            console.error(`Failed to fetch: ${err}`);
            setMesin([]);
            setTotalItems(0);
            toastRef.current?.showToast('GAGAL', 'Gagal memuat data master mesin');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (data) => {
        setErrorMessages(null);
        let updated;

        if (dialogMode === 'add') {
            const res = await fetch('/api/mesin', {
                method: 'POST',
                body: JSON.stringify(data)
            });

            if (!res.ok) {
                if (res.status === 400) {
                    const responseBody = await res.json();

                    setErrorMessages(responseBody.message);
                    console.error('Validation errors:', errorMessages);
                } else {
                    setErrorMessages('Gagal menambahkan data user baru.');
                }

                return;

                // const errorData = await res.json().catch(() => ({ message: 'Gagal memuat data baru.' }));
                // throw new Error(errorData.message);
            }

            const responseBody = await res.json();

            if (responseBody && responseBody.status === '00') {
                toastRef.current?.showToast(responseBody.status, responseBody.message);
                updated = responseBody.master_mesin;
                setMesin((prev) => [...prev, updated]);
            } else {
                toastRef.current?.showToast(responseBody.status, responseBody.message);
            }
        } else if (dialogMode === 'edit' && selectedMesin) {
            console.log(selectedMesin.id);
            const res = await fetch(`/api/mesin/${selectedMesin.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({ message: 'Gagal memperbarui data.' }));
                throw new Error(errorData.message);
            }

            const json = await res.json();
            const responseBody = json.data;

            console.log(`responseBody: ${JSON.stringify(responseBody)}`);

            if (responseBody && responseBody.status === '00') {
                toastRef.current?.showToast(responseBody.status, responseBody.message);
                updated = responseBody.master_mesin;
                setMesin((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
            } else {
                toastRef.current?.showToast(responseBody.status, responseBody.message);
            }
        }

        setDialogMode(null);
        setSelectedMesin(null);
        // fetchMesin();
    };

    const add = async (e) => {
        e.preventDefault();
        console.log();
    };

    useEffect(() => {
        fetchMesin();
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
            <h3 className="text-xl font-semibold">Master Mesin</h3>

            <div className="flex flex-column gap-2 md:flex-row md:justify-content-between md:gap-6 my-3">
                <InputText type="text" placeholder="Cari berdasarkan kode atau nama mesin..." value={filterQuery} onChange={(e) => setFilterQuery(e.target.value)} className="w-full" />

                <Button
                    label="Tambah Mesin"
                    icon="pi pi-plus"
                    onClick={() => {
                        // setAddDialog(true)
                        setDialogMode('add');
                        setSelectedMesin(null);
                    }}
                />
            </div>

            <DataTable
                size="small"
                className="text-sm"
                // value={filteredData}
                value={mesin}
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
                <Column field="kode_mesin" header="Kode Mesin" filter />
                <Column field="nama_mesin" header="Nama Mesin" filter />
                <Column header="Suhu Maksimal" field="suhu_maksimal" body={(row) => `${row.suhu_maksimal}°C`} />
                <Column
                    header="Aksi"
                    body={(row) => (
                        <div className="flex gap-2">
                            <Button
                                icon="pi pi-pencil text-sm"
                                size="small"
                                severity="warning"
                                onClick={() => {
                                    setSelectedMesin(row);
                                    setDialogMode('edit');
                                    // setEditDialog(true);
                                }}
                            />
                            <Button
                                icon="pi pi-trash text-sm"
                                size="small"
                                severity="danger"
                                onClick={() => {
                                    // setSelectedMesin(row);
                                    // setDialogMode('add');
                                    // setDeleteDialog(true);
                                    confirmDialog({
                                        message: `Yakin ingin menghapus mesin "${row.nama_mesin}" (${row.kode_mesin})?`,
                                        header: 'Konfirmasi Hapus',
                                        icon: 'pi pi-exclamation-triangle',
                                        acceptLabel: 'Hapus',
                                        rejectLabel: 'Batal',
                                        acceptClassName: 'p-button-danger',
                                        accept: async () => {
                                            try {
                                                console.log(row.id);
                                                const res = await fetch(`/api/mesin/${row.id}`, {
                                                    method: 'DELETE'
                                                });

                                                toastRef.current?.showToast(res.ok ? '00' : 'error', res.ok ? `Mesin ${row.kode_mesin} berhasil dihapus` : 'Gagal menghapus mesin');

                                                if (!res.ok) throw new Error('Gagal menghapus mesin');

                                                setMesin((prev) => prev.filter((item) => item.id !== row.id));
                                            } catch (err) {
                                                console.error(err);
                                                // optional: show toast error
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

            <MesinDialogForm
                visible={dialogMode !== null}
                mode={dialogMode}
                initialData={selectedMesin}
                errors={errorMessages}
                onHide={() => {
                    setDialogMode(null);
                    setSelectedMesin(null);
                    setErrorMessages(null);
                }}
                onSubmit={handleSubmit}
            />

            <ToastNotifier ref={toastRef} />
        </div>
    );
};

export default MesinPage;
