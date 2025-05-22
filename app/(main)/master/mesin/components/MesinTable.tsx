'use client';

import { Mesin } from '@/types/mesin';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';

interface Props {
    data: Mesin[];
    loading: boolean;
    onEdit: (item: Mesin) => void;
    onDelete: (item: Mesin) => void;
}

const MesinTable = ({ data, loading, onEdit, onDelete }: Props) => {
    return (
        <DataTable size="small" className="text-sm" value={data} paginator rows={10} loading={loading} scrollable>
            <Column field="kode_mesin" header="Kode Mesin" filter />
            <Column field="nama_mesin" header="Nama Mesin" filter />
            <Column header="Suhu Maksimal" field="suhu_maksimal" body={(row) => `${row.suhu_maksimal}°C`} />
            <Column
                header="Aksi"
                body={(row: Mesin) => (
                    <div className="flex gap-2">
                        <Button icon="pi pi-pencil text-sm" size="small" severity="warning" onClick={() => onEdit(row)} />
                        <Button icon="pi pi-trash text-sm" size="small" severity="danger" onClick={() => onDelete(row)} />
                    </div>
                )}
                style={{ width: '150px' }}
            />
        </DataTable>
    );
};

export default MesinTable;
