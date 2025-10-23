'use client';

// import { User } from '@/types/user';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';


const UserTable = ({ data, loading, onEdit, onDelete }) => {
    return (
        <DataTable size="small" className="text-sm" value={data} paginator rows={10} loading={loading} scrollable>
            <Column field="name" header="Name" filter />
            <Column field="email" header="Email" filter />
            <Column field="role" header="Role" />
            <Column
                header="Aksi"
                body={(row) => (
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

export default UserTable;
