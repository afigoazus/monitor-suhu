'use client';

import { ErrorMessage, Form, Formik } from 'formik';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import * as Yup from 'yup';

const defaultValues = {
    name: '',
    email: '',
    password: '',
    role: ''
};

// Skema validasi dasar untuk mode 'tambah'
const addValidationSchema = Yup.object({
    name: Yup.string().required('Nama Pengguna wajib diisi'),
    email: Yup.string().email('Email tidak valid').required('Email Pengguna wajib diisi'),
    password: Yup.string().required('Password Pengguna wajib diisi').min(8, 'Password minimal 8 karakter'),
    role: Yup.string().oneOf(['admin', 'user'], 'Pilihan tidak valid').required('Role Pengguna wajib diisi')
});

// Skema validasi khusus untuk mode 'edit' (password opsional)
const editValidationSchema = Yup.object({
    name: Yup.string().required('Nama Pengguna wajib diisi'),
    email: Yup.string().email('Email tidak valid').required('Email Pengguna wajib diisi'),
    password: Yup.string().min(8, 'Jika diisi, password minimal 8 karakter'), // Tidak ada .required()
    role: Yup.string().oneOf(['admin', 'user'], 'Pilihan tidak valid').required('Role Pengguna wajib diisi')
});

const UserDialogForm = ({ visible, mode, initialData, errors, onHide, onSubmit }) => {
    const roles = ['admin', 'user'];
    const isEdit = mode === 'edit';
    const title = isEdit ? `Edit Data ${initialData?.name}` : 'Tambah Data Pengguna';

    // Pilih skema validasi berdasarkan mode
    const validationSchema = isEdit ? editValidationSchema : addValidationSchema;

    // Untuk mode edit, kosongkan password di initialValues agar tidak terkirim jika tidak diubah
    const formInitialValues = isEdit ? { ...initialData, password: '' } : defaultValues;

    return (
        <Dialog style={{ minWidth: '70vw' }} header={title} visible={visible} onHide={onHide}>
            <Formik
                initialValues={formInitialValues}
                enableReinitialize
                validationSchema={validationSchema}
                onSubmit={(values, actions) => {
                    // Filter password kosong agar tidak dikirim ke API saat edit
                    const submittedValues = { ...values };
                    if (isEdit && !submittedValues.password) {
                        delete submittedValues.password;
                    }
                    onSubmit(submittedValues);
                    actions.setSubmitting(false);
                }}
            >
                {({ values, handleChange, setFieldValue, isSubmitting }) => (
                    <Form>
                        <div className="mt-3">
                            <label htmlFor="name">Nama</label>
                            {/* Hapus 'disabled' agar bisa diedit */}
                            <InputText id="name" name="name" className="w-full mt-2" value={values.name} onChange={handleChange} />
                            <ErrorMessage name="name" component="small" className="p-error" />
                        </div>

                        <div className="mt-3">
                            <label htmlFor="email">Email</label>
                            {/* Biarkan 'disabled' karena email biasanya tidak diubah */}
                            <InputText type="email" id="email" name="email" className="w-full mt-2" value={values.email} onChange={handleChange} disabled={isEdit} />
                            <ErrorMessage name="email" component="small" className="p-error" />
                            {errors && <small className="p-error">{errors}</small>}
                        </div>

                        <div className="mt-3">
                            <label htmlFor="password">Password</label>
                            {/* Hapus 'disabled' dan ganti placeholder */}
                            <Password
                                type="password"
                                id="password"
                                name="password"
                                inputClassName="w-full"
                                className="w-full mt-2"
                                value={values.password}
                                onChange={handleChange}
                                placeholder={isEdit ? 'Kosongkan jika tidak ingin diubah' : ''}
                                toggleMask
                            />
                            <ErrorMessage name="password" component="small" className="p-error" />
                        </div>

                        <div className="mt-3">
                            <label htmlFor="role" className="block">
                                Role
                            </label>{' '}
                            <br />
                            <Dropdown name="role" value={values.role} onChange={(e) => setFieldValue('role', e.value)} options={roles} placeholder="Pilih Role" className="w-full md:w-14rem" />
                            <ErrorMessage name="role" component="small" className="p-error" />
                        </div>

                        <div className="flex justify-content-end gap-2 mt-3">
                            <Button label={isEdit ? 'Update' : 'Simpan'} icon="pi pi-save" type="submit" severity="success" disabled={isSubmitting} />
                        </div>
                    </Form>
                )}
            </Formik>
        </Dialog>
    );
};

export default UserDialogForm;
