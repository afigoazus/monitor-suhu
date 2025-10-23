import { Axios } from '../../../../utils/axios';
import { API_ENDPOINTS } from '../../api';
import { NextResponse } from 'next/server';

export const POST = async (request) => {
    try {
        const body = await request.json();
        const response = await Axios.post(API_ENDPOINTS.REGISTER, body);

        return NextResponse.json({ data: response.data });
    } catch (error) {
        if (error.response) {
            return NextResponse.json({ message: 'Gagal melakukan registrasi' }, { status: error.response.status });
        }

        return NextResponse.json({ message: `Tidak dapat terhubung ke server` }, { status: 500 });
    }
};
