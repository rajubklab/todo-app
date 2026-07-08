import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function GET() {
  const todos = await prisma.todo.findMany({
    orderBy: {
      id: "desc",
    },
  });

  return Response.json(todos);
}

export async function POST(req: Request) {
  const body = await req.json();

  const todo = await prisma.todo.create({
    data: {
      title: body.title,
    },
  });

  return Response.json(todo);
}

export async function DELETE(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");

  if (!id) {
    return Response.json({ error: "ID is required" }, { status: 400 });
  }

  const todo = await prisma.todo.delete({
    where: {
      id: parseInt(id),
    },
  });

  return Response.json(todo);
}
