'use client';

import { useEffect, useState } from 'react';
import { Button } from 'primereact/button';
import { Mesin } from '@/types/mesin';
import MesinTable from './components/MesinTable';
import MesinDialog from './components/MesinDialog';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';

const MesinPage = () => {
    const [dialog, setDialog] = useState<'add' | 'edit' | 'delete' | null>(null);
    const [mesin, setMesin] = useState<Mesin[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [selectedMesin, setSelectedMesin] = useState<Mesin | null>(null);

    const fetchMesin = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/mesin');
            const json = await res.json();

            setMesin(json.data.master_mesin);
        } catch (err) {
            console.error(`Failed to fetch: ${err}`);
        } finally {
            setIsLoading(false);
        }
    };

    const openDialog = (mode: 'add' | 'edit' | 'delete', mesin?: Mesin) => {
        setDialog(mode);
        setSelectedMesin(mesin ?? null);
    };

    const closeDialog = () => {
        setDialog(null);
        setSelectedMesin(null);
    };

    useEffect(() => {
        fetchMesin();
    }, []);

    return (
        <div className="card">
            <h3 className="text-xl font-semibold">Master Mesin</h3>

            <div className="flex justify-content-end my-3">
                <Button label="Tambah Mesin" icon="pi pi-plus" onClick={() => console.log('Tambah')} />
            </div>

            {/*
<MesinTable data={mesin} loading={isLoading} onEdit={(mesin) => openDialog('edit', mesin)} onDelete={(mesin) => openDialog('delete', mesin)} />
            */}

            {/*
             <MesinDialog
                mode={dialog}
                visible={!!dialog}
                mesin={selectedMesin}
                onHide={closeDialog}
                onSuccess={() => {
                    fetchMesin();
                    closeDialog();
                }}
            />
            */}

            <DataTable size="small" className="text-sm" value={mesin} paginator rows={10} loading={isLoading} scrollable>
                <Column field="kode_mesin" header="Kode Mesin" filter />
                <Column field="nama_mesin" header="Nama Mesin" filter />
                <Column header="Suhu Maksimal" field="suhu_maksimal" body={(row) => `${row.suhu_maksimal}°C`} />
                <Column
                    header="Aksi"
                    body={(row: Mesin) => (
                        <div className="flex gap-2">
                            <Button icon="pi pi-pencil text-sm" size="small" severity="warning" onClick={() => console.log('Edit')} />
                            <Button icon="pi pi-trash text-sm" size="small" severity="danger" onClick={() => console.log('Delete')} />
                        </div>
                    )}
                    style={{ width: '150px' }}
                />
            </DataTable>
            <Dialog visible={dialog === 'add'}>
                <form>
                    <div className="mb-3">
                        <label htmlFor="kode-mesin">Kode Mesin</label>
                        <InputText type="text" className="w-full mt-3" placeholder="Kode Mesin" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="nama-mesin">Nama Mesin</label>
                        <InputText type="text" className="w-full mt-3" placeholder="Nama Mesin" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="suhu-maksiaml">Suhu Maksimal Mesin</label>
                        <div className="p-inputgroup mt-3">
                            <InputNumber type="text" placeholder="Suhu Maksimal Mesin" useGrouping={false} />
                            <span className="p-inputgroup-addon">°C</span>
                        </div>
                    </div>

                    <div className="flex justify-content-end">
                        <Button label="Submit" severity="success" icon="pi pi-save" />
                    </div>
                </form>
            </Dialog>
        </div>
    );
};

export default MesinPage;
