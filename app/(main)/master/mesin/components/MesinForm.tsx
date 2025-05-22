'use client';

import { Mesin } from '@/types/mesin';
import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { useEffect, useState } from 'react';

// <Formik
//                 initialValues={initialValues}
//                 // validationSchema={MesinSchema}
//                 enableReinitialize
//                 // onSubmit={(values, { resetForm }) => {
//                 //     onSubmit(values);
//                 //     resetForm();
//                 // }}
//                 onSubmit={(values) => onSubmit(values)}
//             >
//                 {({ values, handleChange, setFieldValue }) => (
//                     <Form className="">
//                         {/* flex flex-col gap-4 */}
//                         <div>
//                             <label htmlFor="kode_mesin">Kode Mesin</label>
//                             <InputText id="kode_mesin" name="kode_mesin" className="w-full mt-2" value={values.kode_mesin} onChange={handleChange} placeholder="Kode Mesin" />
//                         </div>

//                         <div className="mt-3">
//                             <label htmlFor="nama_mesin">Nama Mesin</label>
//                             <InputText id="nama_mesin" name="nama_mesin" className="w-full mt-2" value={values.nama_mesin} onChange={handleChange} placeholder="Nama Mesin" />
//                         </div>

//                         <div className="mt-3">
//                             <label htmlFor="suhu_maksimal">Suhu Maksimal</label>
//                             <div className="p-inputgroup mt-2">
//                                 <InputNumber id="suhu_maksimal" value={values.suhu_maksimal} onValueChange={(e) => setFieldValue('suhu_maksimal', e.value ?? 0)} useGrouping={false} className="w-full" />
//                                 <span className="p-inputgroup-addon">°C</span>
//                             </div>
//                         </div>

//                         <div className="flex justify-content-end mt-4">
//                             <Button type="submit" label="Simpan" icon="pi pi-save" />
//                         </div>
//                     </Form>
//                 )}
//             </Formik>

interface Props {
    mesin: Mesin | null;
    onSuccess: () => void;
}

const MesinForm = ({ mesin, onSuccess }: Props) => {
    const formik = useFormik({
        initialValues: {
            kode_mesin: mesin?.kode_mesin || '',
            nama_mesin: mesin?.nama_mesin || '',
            suhu_maksimal: mesin?.suhu_maksimal || 0
        },
        enableReinitialize: true,
        onSubmit: async (values, { setSubmitting }) => {
            const method = mesin ? 'PUT' : 'POST';
            const url = mesin ? `/api/mesin/${mesin.id}` : '/api/mesin';

            await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values)
            });

            setSubmitting(false);
            onSuccess();
        }
    });

    return (
        <form onSubmit={formik.handleSubmit}>
            {/* className="flex flex-col gap-4" */}
            <div className="mt-3">
                <label>Kode Mesin</label>
                <InputText name="kode_mesin" value={formik.values.kode_mesin} onChange={formik.handleChange} className="mt-3 w-full" placeholder="Kode Mesin" />
            </div>
            <div className="mt-3">
                <label>Nama Mesin</label>
                <InputText name="nama_mesin" value={formik.values.nama_mesin} onChange={formik.handleChange} className="mt-3 w-full" placeholder="Nama Mesin" />
            </div>
            <div className="mt-3">
                <label>Suhu Maksimal</label>
                <InputNumber name="suhu_maksimal" value={formik.values.suhu_maksimal} onValueChange={(e) => formik.setFieldValue('suhu_maksimal', e.value ?? 0)} useGrouping={false} className="mt-3 w-full" />
            </div>

            <div className="mt-3 flex justify-end">
                <Button type="submit" label="Simpan" icon="pi pi-save" loading={formik.isSubmitting} />
            </div>
        </form>
    );
};

export default MesinForm;
