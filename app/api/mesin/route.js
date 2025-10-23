import { Axios } from '../../../utils/axios';
import { API_ENDPOINTS } from '../api';
import { NextRequest, NextResponse } from 'next/server';

export const GET = async (request) => {
    try {
        const url = new URL(request.url);

        const page = url.searchParams.get('page') || 1;
        const limit = url.searchParams.get('limit') || 10;
        const search = url.searchParams.get('search') || '';

        const response = await Axios.get(API_ENDPOINTS.GETALLMESIN, {
            params: {
                page: page,
                limit: limit,
                search: search
            }
        });
        // console.log(response.data);
        return NextResponse.json(response.data);
    } catch (err) {
        return NextResponse.json({ message: 'Gagal mendapatkan data master mesin' }, { status: 500 });
    }
};

export const POST = async (request) => {
    try {
        const body = await request.json();

        const response = await Axios.post(API_ENDPOINTS.ADDMESIN, body);

        return NextResponse.json(response.data);
    } catch (err) {
        if (err.response) {
            return NextResponse.json(err.response.data, { status: err.response.status });
        } else {
            return NextResponse.json({ message: 'Gagal Menambahkan data master mesin' }, { status: 500 });
        }
    }
};
