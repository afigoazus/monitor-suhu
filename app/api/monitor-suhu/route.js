// import { API_ENDPOINTS } from '@/app/api/api';
import { API_ENDPOINTS } from '../api';
// import { Axios } from '@/utils/axios';
import { Axios } from '../../../utils/axios';
import { NextRequest, NextResponse } from 'next/server';

export const GET = async (request) => {
    try {
        const url = new URL(request.url);

        const page = url.searchParams.get('page') || 1;
        const limit = url.searchParams.get('limit') || 10;
        const search = url.searchParams.get('search') || '';
        const startDate = url.searchParams.get('startDate') || '';
        const endDate = url.searchParams.get('endDate') || '';

        const response = await Axios.get(API_ENDPOINTS.GETALLMONITORSUHU, {
            params: {
                page: page,
                limit: limit,
                search: search,
                startDate: startDate,
                endDate: endDate
            }
        });

        return NextResponse.json(response.data);
    } catch (err) {
        if (err.response) {
            return NextResponse.json(err.response.data, { status: err.response.status });
        }

        return NextResponse.json({ message: 'Failed to fetch data' }, { status: 500 });
    }
};

export const POST = async (request) => {
    try {
        const body = await request.json();

        const response = await Axios.post(API_ENDPOINTS.ADDMONITORSUHU, body);

        return NextResponse.json(response.data);
    } catch (err) {
        return NextResponse.json({ message: 'Failed to post data' }, { status: 500 });
    }
};
