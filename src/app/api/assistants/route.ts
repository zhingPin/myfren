// app/api/assistants/route.ts
import { NextResponse } from "next/server";
// import { redirect } from "next/navigation";

export async function GET() {
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants`,
            {
                method: "GET",
                headers: { "Content-Type": "application/json" },
                cache: "no-store",
            }
        );
        // console.log(await res);

        const data = await res.json();
        console.log("API ROUTE ASSISTANTS", data);
        return NextResponse.json(data);
    } catch (error) {
        console.error("Error fetching assistants:", error);
        return NextResponse.json({ error: "Failed to fetch assistants" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const name = formData.get("name");
        const prompt = formData.get("prompt");
        const toolNames = formData.getAll("toolNames"); // multiple checkboxes

        // now build your payload
        const payload = {
            name,
            prompt,
            toolNames,
        };

        // send to your Express API
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_EXPRESS_TEST__BASE_URL}/api/v1/assistants/custom`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            }
        );

        if (!res.ok) {
            // handle error gracefully
            const text = await res.text();
            return new Response(`Failed to create assistant: ${text}`, {
                status: res.status,
            });
        }
        return NextResponse.json({
            status: "success",
            redirect: "/assistants",
        });

        // return new Response(await res.text(), { status: res.status });

    } catch (Error) {
        console.error(Error);
        return new Response("Error creating assistant", { status: 500 });
    }

}

