// app/api/me/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
    // get JWT cookie from Next.js server-side
    const cookieStore = await cookies();
    const token = cookieStore.get("jwt")?.value;

    // ask your Express API who the user is
    const apiRes = await fetch(
        `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/user/me`,
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                // pass JWT to Express
                Authorization: `Bearer ${token}`,
            },
        }
    );

    const data = await apiRes.json();

    return NextResponse.json(data, { status: apiRes.status });
}
