'use client';

import SuhuDialogForm from '../suhu/components/SuhuDialogForm';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { useEffect, useRef, useState } from 'react';
import { formatISODate } from '../../../../utils/format-iso-date';
import { FileUpload } from 'primereact/fileupload';
import ToastNotifier from '../../../components/ToastNotifier';
import { InputText } from 'primereact/inputtext';
import { Calendar } from 'primereact/calendar';

const SuhuPage = () => {
    const toastRef = useRef(null);
    const isInitialLoad = useRef(true);

    const [isLoading, setIsLoading] = useState(false);
    const [monitorSuhu, setMonitorSuhu] = useState([]);
    const [mesin, setMesin] = useState([]);

    // --- State Filter ---
    const [filterQuery, setFilterQuery] = useState('');
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);

    // --- State Dialog & Error ---
    const [selectedMonitorSuhu, setSelectedMonitorSuhu] = useState(null);
    const [dialogMode, setDialogMode] = useState(null);
    const [fileUploadDialog, setFileUploadDialog] = useState(false);
    const [errorMessages, setErrorMessages] = useState(null); // [KONSISTEN] State untuk error

    // --- State Paginasi ---
    const [totalItems, setTotalItems] = useState(0);
    const [lazyParams, setLazyParams] = useState({
        first: 0,
        rows: 10,
        page: 1 // [KONSISTEN] Halaman 1-based
    });

    // [KONSISTEN] Fetch Master Mesin (hanya data pendukung)
    const fetchMasterMesin = async () => {
        try {
            const res = await fetch('/api/mesin');
            const json = await res.json();
            // Sesuaikan dengan response API Anda, misal: json.master_mesin atau json.data.master_mesin
            setMesin(json.master_mesin);
        } catch (err) {
            console.error(`Failed to fetch mesin: ${err.message}`);
        }
    };

    // [KONSISTEN] Fungsi fetch utama
    const fetchMonitorSuhu = async () => {
        setIsLoading(true);

        const page = lazyParams.page;
        const limit = lazyParams.rows;

        // Ambil filter langsung dari state
        const searchQuery = encodeURIComponent(filterQuery);
        const start = startDate ? startDate.toISOString().split('T')[0] : '';
        const end = endDate ? endDate.toISOString().split('T')[0] : '';

        try {
            const res = await fetch(`/api/monitor-suhu?page=${page}&limit=${limit}&search=${searchQuery}&startDate=${start}&endDate=${end}`, {
                cache: 'no-store'
            });
            const response = await res.json();

            // Sesuaikan dengan struktur API /api/monitor-suhu Anda
            if (response.status === '00' || response.status === 'SUKSES') {
                if (isInitialLoad.current) {
                    toastRef.current?.showToast(response.status, response.message);
                    isInitialLoad.current = false;
                }
                setMonitorSuhu(response.monitor_suhu);
                setTotalItems(response.meta.totalItems);
            } else {
                if (!isInitialLoad.current || response.status !== 'NOT_FOUND') {
                    toastRef.current?.showToast(response.status, response.message);
                }
                setMonitorSuhu([]);
                setTotalItems(0);
            }
        } catch (err) {
            console.error(`Failed to fetch: ${err.message}`);
            setMonitorSuhu([]);
            setTotalItems(0);
            toastRef.current?.showToast('GAGAL', 'Gagal mengambil data monitor suhu');
        } finally {
            setIsLoading(false);
        }
    };

    // [KONSISTEN] Logika submit form
    const handleSubmit = async (data) => {
        setErrorMessages(null); // Reset error
        // let updated;

        if (dialogMode === 'add') {
            const res = await fetch('/api/monitor-suhu', {
                method: 'POST',
                body: JSON.stringify(data)
            });

            if (!res.ok) {
                const errorData = await res.json();
                if (res.status === 400) {
                    setErrorMessages(errorData.errors); // Asumsi error validasi
                } else {
                    setErrorMessages([{ message: errorData.message || 'Gagal menambah data' }]);
                }
                return; // Hentikan eksekusi
            }

            const responseBody = await res.json(); // Asumsi: { status, message, monitor_suhu }

            console.log(`Status json: ${responseBody.status}`);

            if (responseBody && responseBody.status === '00') {
                toastRef.current?.showToast(responseBody.status, responseBody.message);
                // const prevPage = lazyParams.page;
                // setLazyParams((prev) => ({
                //     ...prev,
                //     page: prevPage,
                //     first: (prevPage - 1) * prev.rows
                // }));

                const updated = responseBody.monitor_suhu;
                // [KONSISTEN] Update state lokal
                setMonitorSuhu((prev) => [...prev, updated]);
                // setTotalItems((prev) => prev + 1); // Update total
                // setMonitorSuhu((prev) => [...prev, updated]);
            }
        } else if (dialogMode === 'edit' && selectedMonitorSuhu) {
            const res = await fetch(`/api/monitor-suhu/${selectedMonitorSuhu.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!res.ok) {
                const errorData = await res.json();
                if (res.status === 400) {
                    setErrorMessages(errorData.errors);
                } else {
                    setErrorMessages([{ message: errorData.message || 'Gagal update data' }]);
                }
                return;
            }

            const responseBody = await res.json(); // Asumsi: { status, message, monitor_suhu }

            if (responseBody && responseBody.status == '00') {
                toastRef.current?.showToast(responseBody.status, responseBody.message);
                const updated = responseBody.monitor_suhu;
                // [KONSISTEN] Update state lokal
                setMonitorSuhu((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
            }
        }
        setDialogMode(null);
        setSelectedMonitorSuhu(null);
    };

    const handleClearFilters = () => {
        setFilterQuery('');
        setStartDate(null);
        setEndDate(null);
    };

    // [KONSISTEN] useEffect utama: Hanya bergantung pada lazyParams
    useEffect(() => {
        fetchMonitorSuhu();
    }, [lazyParams]);

    // [KONSISTEN] useEffect untuk debounce filter
    useEffect(() => {
        const timer = setTimeout(() => {
            setLazyParams((prev) => ({
                ...prev,
                first: 0,
                page: 1 // Reset ke halaman 1
            }));
        }, 500); // 500ms debounce

        return () => clearTimeout(timer);
    }, [filterQuery, startDate, endDate]); // Memicu pada semua perubahan filter

    // [KONSISTEN] useEffect untuk data pendukung (sekali jalan)
    useEffect(() => {
        fetchMasterMesin();
    }, []);

    return (
        <div className="card">
            <h3 className="tex t-xl font-semibold">Update Suhu Mesin</h3>
            <div className="flex flex-column md:flex-row md:justify-content-between gap-3 my-3">
                {/* [KONSISTEN] Filter digabung */}
                <div className="flex flex-column gap-2 md:flex-row md:gap-4">
                    <InputText type="text" placeholder="Cari kode/keterangan..." value={filterQuery} onChange={(e) => setFilterQuery(e.target.value)} />
                    <Calendar value={startDate} onChange={(e) => setStartDate(e.target.value)} placeholder="Tanggal Mulai" dateFormat="dd-mm-yy" showIcon />
                    <Calendar value={endDate} onChange={(e) => setEndDate(e.target.value)} placeholder="Tanggal Selesai" dateFormat="dd-mm-yy" showIcon />

                    <Button icon="pi pi-times" severity="danger" onClick={handleClearFilters} tooltip="Hapus Semua Filter" tooltipOptions={{ position: 'top' }} disabled={!filterQuery && !startDate && !endDate} />
                </div>

                <div className="flex gap-4">
                    <Button className="text-sm" label="Import excel" icon="pi pi-file" onClick={() => setFileUploadDialog(true)} size="small" />
                    <Button
                        className="text-sm"
                        label="Tambah Data"
                        icon="pi pi-plus"
                        onClick={() => {
                            setDialogMode('add');
                            setSelectedMonitorSuhu(null);
                        }}
                        size="small"
                    />
                </div>
            </div>
            <DataTable
                size="small"
                className="text-sm"
                value={monitorSuhu} // Langsung dari state
                paginator
                rows={lazyParams.rows}
                rowsPerPageOptions={[10, 25, 50]}
                lazy
                totalRecords={totalItems}
                first={lazyParams.first}
                // [KONSISTEN] Paginator 1-based
                onPage={(event) =>
                    setLazyParams({
                        rows: event.rows,
                        first: event.first,
                        page: event.page + 1 // event.page 0-based, jadi +1
                    })
                }
                loading={isLoading}
                scrollable
            >
                <Column field="kode_mesin" header="Kode Mesin" />
                <Column field="tanggal_input" header="Tanggal Input" body={(row) => formatISODate(row.tanggal_input)} sortable />
                <Column field="keterangan_suhu" header="Keterangan Suhu" body={(row) => `${row.keterangan_suhu}°C`} />
                <Column
                    header="Aksi"
                    body={(row) => (
                        <div className="flex gap-2">
                            <Button
                                icon="pi pi-pencil text-sm"
                                size="small"
                                severity="warning"
                                onClick={() => {
                                    setSelectedMonitorSuhu(row);
                                    setDialogMode('edit');
                                }}
                            />
                            <Button
                                icon="pi pi-trash text-sm"
                                size="small"
                                severity="danger"
                                onClick={() => {
                                    confirmDialog({
                                        message: `Yakin ingin menghapus data ${row.kode_mesin} tanggal ${formatISODate(row.tanggal_input)}?`,
                                        header: 'Konfirmasi Hapus',
                                        acceptLabel: 'Hapus',
                                        rejectLabel: 'Batal',
                                        acceptClassName: 'p-button-danger',
                                        // [KONSISTEN] Logika hapus
                                        accept: async () => {
                                            try {
                                                const res = await fetch(`/api/monitor-suhu/${row.id}`, {
                                                    method: 'DELETE'
                                                });
                                                const json = await res.json();

                                                if (!res.ok) {
                                                    throw new Error(json.message || 'Gagal menghapus');
                                                }

                                                setMonitorSuhu((prev) => prev.filter((item) => item.id !== row.id));

                                                // if (monitorSuhu.length === 1 && lazyParams.page > 1) {
                                                //     const prevPage = lazyParams.page - 1;
                                                //     setLazyParams((prev) => ({
                                                //         ...prev,
                                                //         page: prevPage,
                                                //         first: (prevPage - 1) * prev.rows
                                                //     }));
                                                // } else {
                                                //     fetchMonitorSuhu();
                                                // }

                                                toastRef.current?.showToast(res.ok ? '00' : 'error', res.ok ? `Suhu mesin ${row.kode_mesin} dengan suhu ${row.keterangan_suhu} berhasil dihapus` : 'Gagal menghapus suhu    ');
                                                // [KONSISTEN] Update state lokal
                                                // setMonitorSuhu((prev) => prev.filter((item) => item.id !== row.id));
                                                // setTotalItems((prev) => prev - 1);
                                            } catch (err) {
                                                console.error(err.message);
                                                toastRef.current?.showToast('GAGAL', err.message);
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
            <SuhuDialogForm
                visible={dialogMode !== null}
                mode={dialogMode}
                initialData={selectedMonitorSuhu}
                mesin={mesin}
                errors={errorMessages} // [KONSISTEN] Teruskan error
                onHide={() => {
                    setDialogMode(null);
                    setSelectedMonitorSuhu(null);
                    setErrorMessages(null); // [KONSISTEN] Bersihkan error
                }}
                onSubmit={handleSubmit}
            />
            <Dialog style={{ minWidth: '70vw' }} header="Import Data" visible={fileUploadDialog} onHide={() => setFileUploadDialog(false)}>
                <FileUpload
                    name="file"
                    url="/api/monitor-suhu/import"
                    accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                    chooseLabel="Upload Excel"
                    customUpload
                    uploadHandler={async (event) => {
                        const file = event.files[0];
                        const formData = new FormData();
                        formData.append('file', file);

                        try {
                            const res = await fetch('/api/monitor-suhu/import', {
                                method: 'POST',
                                body: formData
                            });

                            const json = await res.json();
                            if (!res.ok) {
                                throw new Error(json.message || 'Import failed');
                            }

                            if (json.status === 'SUKSES') {
                                toastRef.current?.showToast(json.status, json.message);
                                // [KONSISTEN] Reset ke halaman 1 untuk refresh
                                setLazyParams((prev) => ({ ...prev, page: 1, first: 0 }));
                                setFileUploadDialog(false);
                            } else {
                                toastRef.current?.showToast(json.status, json.message);
                            }
                        } catch (err) {
                            console.error(`Import Error: ${err.message}`);
                            toastRef.current?.showToast('GAGAL', err.message);
                        }
                    }}
                />
            </Dialog>
            <ToastNotifier ref={toastRef} />;
        </div>
    );
};

export default SuhuPage;
