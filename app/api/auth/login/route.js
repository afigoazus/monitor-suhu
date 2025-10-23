import { Axios } from '../../../../utils/axios';
import { NextResponse } from 'next/server';
import { API_ENDPOINTS } from '../../api';

export const POST = async (request) => {
    try {
        const body = await request.json();
        const response = await Axios.post(API_ENDPOINTS.LOGIN, body, {
            withCredentials: true
        });

        const cookieHeader = response.headers['set-cookie'];
        const responseToBrowser = NextResponse.json({ data: response.data });

        if (cookieHeader) {
            responseToBrowser.headers.set('Set-Cookie', cookieHeader);
        }

        return responseToBrowser;
    } catch (error) {
        if (error.response) {
            return NextResponse.json({ message: 'Email atau password salah' }, { status: error.response.status });
        }

        return NextResponse.json({ message: `Tidak dapat terhubung ke server` }, { status: 500 });
    }
};
