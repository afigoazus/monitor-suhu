import { Axios } from '../../../../utils/axios';
import { API_ENDPOINTS } from '../../api';
import { NextResponse } from 'next/server';

export const GET = async ({ params }) => {
    try {
        const response = await Axios.get(API_ENDPOINTS.GETUSERSBYID(params.id));

        return NextResponse.json({ data: response.data });
    } catch (error) {
        return NextResponse.json({ message: 'Gagal mendapatkan data user dari id yang diberikan' }, { status: 500 });
    }
};

export const PUT = async (request, { params }) => {
    try {
        const body = await request.json();
        const response = await Axios.put(API_ENDPOINTS.EDITUSERS(params.id), body);

        console.error(params);

        return NextResponse.json({ data: response.data });
    } catch (error) {
        return NextResponse.json({ message: 'Gagal mengupdate ata user' }, { status: 500 });
    }
};

export const DELETE = async (request, { params }) => {
    try {
        const response = await Axios.delete(API_ENDPOINTS.DELETEUSERS(params.id));

        return NextResponse.json({ data: response.data });
    } catch (error) {
        console.error(error);

        return NextResponse.json({ message: 'Gagal menghapus data user' }, { status: 500 });
    }
};
