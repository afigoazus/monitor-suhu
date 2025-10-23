import { date } from 'yup';
import { Axios } from '../../../utils/axios';
import { API_ENDPOINTS } from '../api';
import { NextResponse } from 'next/server';

export const GET = async (request) => {
    try {
        const url = new URL(request.url);

        const page = url.searchParams.get('page') || 1;
        const limit = url.searchParams.get('limit') || 10;
        const search = url.searchParams.get('search') || '';

        const response = await Axios.get(API_ENDPOINTS.GETALLUSERS, {
            params: {
                page: page,
                limit: limit,
                search: search
            }
        });

        return NextResponse.json(response.data);
    } catch (err) {
        return NextResponse.json({ message: 'Failed to fetch mesin data' }, { status: 500 });
    }
};

export const POST = async (request) => {
    try {
        const body = await request.json();
        const response = await Axios.post(API_ENDPOINTS.ADDUSERS, body);

        return NextResponse.json(response.data);
    } catch (err) {
        if (err.response) {
            return NextResponse.json(err.response.data, { status: err.response.status });
        } else {
            return NextResponse.json({ message: 'Gagal menambahkan data user baru.' }, { status: 500 });
        }
    }
};
