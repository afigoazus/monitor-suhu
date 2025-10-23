import { NextResponse } from 'next/server';
import { Axios } from '../../../../utils/axios';
import { API_ENDPOINTS } from '../../api';

export const POST = async (request) => {
    try {
        const response = await Axios.post(
            API_ENDPOINTS.LOGOUT,
            {},
            {
                withCredentials: true
            }
        );

        const cookieHeader = response.headers['set-cookie'];

        const responseToBrowser = NextResponse.json({ message: response.data.message || 'Logout berhasil' });

        if (cookieHeader) {
            responseToBrowser.headers.set('Set-Cookie', cookieHeader);
        }

        return responseToBrowser;
    } catch (error) {
        if (error.response) {
            return NextResponse.json({ message: error.response.data.message || 'Gagal untuk logout' }, { status: error.response.status });
        }

        return NextResponse.json({ message: 'Terjadi kesalahan pada server saat logout' }, { status: 500 });
    }
};
