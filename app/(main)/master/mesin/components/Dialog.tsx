import { Button } from 'primereact/button';
import { Dialog, DialogProps } from 'primereact/dialog';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import React from 'react';

const CustomDialog = (props: DialogProps) => {
    return (
        <Dialog {...props}>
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
    );
};

export default CustomDialog;
