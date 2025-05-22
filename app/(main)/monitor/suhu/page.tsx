'use client';

import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { useEffect, useState } from 'react';

const SuhuPage = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [monitorSuhu, setMonitorSuhu] = useState();

    const fetchMonitorSuhu = async () => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/monitor-suhu');
            const json = await res.json();

            setMonitorSuhu(json.data);
        } catch (err) {
            console.error(`Failed to fetch: ${err}`);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMonitorSuhu();
    }, []);

    return (
        <div className="card">
            <h3 className="text-xl font-semibold">Update Suhu Mesin</h3>

            <DataTable value={monitorSuhu} loading={isLoading}>
                <Column field="kode_mesin" header="Kode Mesin" filter />
                <Column
                    field="tanggal_input"
                    header="Tanggal Input"
                    body={(row) => {
                        const [day, month, year] = row.tanggal_input.split(' ')[0].split('-');
                        // const dateObj = new Date(year, month - 1, day);

                        return `${day}-${month}-${year}`;
                    }}
                />
                <Column
                    field="tanggal_input"
                    header="Waktu Input"
                    body={(row) => {
                        const [hours, minutes] = row.tanggal_input.split(' ')[1].split(':');

                        return `${hours}:${minutes}`;
                    }}
                />
                <Column field="suhu" header="Keterangan Suhu" body={(row) => `${row.suhu}°C`} />
            </DataTable>
        </div>
    );
};

export default SuhuPage;
