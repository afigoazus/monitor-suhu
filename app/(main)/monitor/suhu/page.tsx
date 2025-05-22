'use client';

import { Mesin } from '@/types/mesin';
import { MonitorSuhu } from '@/types/monitor-suhu';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { useEffect, useState } from 'react';

const SuhuPage = () => {
    const [addDialog, setAddDialog] = useState<boolean>(false);
    const [editDialog, setEditDialog] = useState<boolean>(false);
    const [deleteDialog, setDeleteDialog] = useState<boolean>(false);

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [monitorSuhu, setMonitorSuhu] = useState<MonitorSuhu[]>([]);
    const [mesin, setMesin] = useState<Mesin[]>([]);

    const fetchMasterMesin = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/mesin');
            const json = await res.json();

            setMesin(json.data.master_mesin);
        } catch (err) {
            console.error(`Failed to fetch: ${(err as Error).message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchMonitorSuhu = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/monitor-suhu');
            const json = await res.json();

            console.log(json);

            if (json.data.status !== '03') {
                setMonitorSuhu(json.data.monitor_suhu);
            }
        } catch (err) {
            console.error(`Failed to fetch: ${(err as Error).message}`);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMonitorSuhu();
        fetchMasterMesin();
    }, []);

    return (
        <div className="card">
            <h3 className="text-xl font-semibold">Update Suhu Mesin</h3>

            <div className="flex justify-content-end my-3">
                <Button label="Tambah Data" icon="pi pi-plus" onClick={() => setAddDialog(true)} />
            </div>

            <DataTable size="small" className="text-sm" value={monitorSuhu} paginator rows={10} loading={isLoading} scrollable>
                <Column field="kode_mesin" header="Kode Mesin" filter />
                <Column
                    field="tanggal_input"
                    header="Tanggal Input"
                    body={(row) => {
                        const [day, month, year] = row.tanggal_input.split(' ')[0].split('-');
                        // const dateObj = new Date(year, month - 1, day);

                        return `${day}-${month}-${year}`;
                    }}
                    sortable
                />
                <Column
                    field="waktu_input"
                    header="Waktu Input"
                    body={(row) => {
                        const [hours, minutes] = row.tanggal_input.split(' ')[1].split(':');

                        return `${hours}:${minutes}`;
                    }}
                    sortable
                />
                <Column field="suhu" header="Keterangan Suhu" body={(row) => `${row.suhu}°C`} />

                <Column
                    header="Aksi"
                    body={(row: MonitorSuhu) => (
                        <div className="flex gap-2">
                            <Button
                                icon="pi pi-pencil text-sm"
                                size="small"
                                severity="warning"
                                onClick={() => {
                                    setEditDialog(true);
                                }}
                            />
                            <Button
                                icon="pi pi-trash text-sm"
                                size="small"
                                severity="danger"
                                onClick={() => {
                                    setDeleteDialog(true);
                                }}
                            />
                        </div>
                    )}
                    style={{ width: '150px' }}
                />
            </DataTable>

            <Dialog style={{ minWidth: '50vw' }} header="Tambah Data Suhu Baru" visible={addDialog} onHide={() => setAddDialog(false)}>
                <form>
                    <div className="mb-3">
                        <label htmlFor="kode-mesin">Kode Mesin</label>
                        <Dropdown className="w-full mt-3" options={mesin} optionLabel="kode_mesin" optionValue="id" placeholder="Kode Mesin" filter />
                    </div>

                    <div className="mb-3 grid">
                        <div className="col-12 md:col-6">
                            <label htmlFor="tanggal_input">Tanggal Input</label>
                            <Calendar className="w-full mt-3" placeholder="Tanggal Input" />
                        </div>
                        <div className="col-12 md:col-6">
                            <label htmlFor="waktu_input">Waktu Input</label>
                            <Calendar className="w-full mt-3" placeholder="Wakut Input" showTime timeOnly hourFormat="24" />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label htmlFor="suhu-maksiaml">Suhu Mesin</label>
                        <div className="p-inputgroup mt-3">
                            <InputNumber placeholder="Suhu Mesin" useGrouping={false} />
                            <span className="p-inputgroup-addon">°C</span>
                        </div>
                    </div>

                    <div className="flex justify-content-end">
                        <Button label="Simpan" icon="pi pi-save" severity="success" />
                    </div>
                </form>
            </Dialog>
        </div>
    );
};

export default SuhuPage;
