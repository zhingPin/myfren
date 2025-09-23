// app/api/login/route.ts
import { NextRequest, NextResponse } from "next/server";
// import { cookies } from "next/headers";


export async function POST(req: NextRequest) {
    const body = await req.json();

    const apiRes = await fetch(
        `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/user/login`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        }
    );

    const data = await apiRes.json();

    // manually forward Set-Cookie header so the browser gets it
    const res = NextResponse.json(data, { status: apiRes.status });
    const setCookie = apiRes.headers.get("set-cookie");
    if (setCookie) {
        res.headers.set("Set-Cookie", setCookie);
    }

    return res;
}
