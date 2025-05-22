import { Dialog, DialogProps } from 'primereact/dialog';
import React from 'react';
import * as Yup from 'yup';
import { Mesin } from '@/types/mesin';
import { Field, Form, Formik } from 'formik';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import MesinForm from './MesinForm';

// interface Props extends DialogProps {
//     initialValues: Mesin;
//     onSubmit: (value: Mesin) => void;
// }

interface Props {
    mode: 'add' | 'edit' | 'delete' | null;
    visible: boolean;
    mesin: Mesin | null;
    onHide: () => void;
    onSuccess: () => void;
}

const MesinSchema = Yup.object().shape({
    kode_mesin: Yup.string().required('Kode tidak boleh kosong'),
    nama_mesin: Yup.string().required('Nama tidak boleh kosong'),
    suhu_maksimal: Yup.number().required('Suhu maksimal tidak boleh kosong')
});

const MesinDialog = ({ mode, visible, mesin, onHide, onSuccess }: Props) => {
    const isForm = mode === 'add' || mode === 'edit';
    const isDelete = mode === 'delete';

    return (
        <Dialog header={mode === 'add' ? 'Tambah Data Mesin' : mode === 'edit' ? 'Edit Data Mesin' : 'Hapus Data Mesin'} visible={visible} style={{ width: '50vw' }} onHide={onHide} modal>
            {isForm && <MesinForm mesin={mesin} onSuccess={onSuccess} />}
            {isDelete && (
                <div className="flex flex-col gap-4">
                    <p>
                        {mesin?.id}
                        Yakin ingin menghapus mesin <strong>{mesin?.nama_mesin}</strong>?
                    </p>
                    <div className="flex justify-end gap-2">
                        <Button label="Batal" onClick={onHide} />
                        <Button
                            label="Hapus"
                            icon="pi pi-trash"
                            severity="danger"
                            onClick={async () => {
                                await fetch(`/api/mesin/${mesin?.id}`, { method: 'DELETE' });
                                onSuccess();
                            }}
                        />
                    </div>
                </div>
            )}
        </Dialog>
    );
};

export default MesinDialog;
