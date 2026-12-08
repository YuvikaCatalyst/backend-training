import prisma from "../../shared/db/prisma.js";

async function getPostsWithAuthorAndCommentCount() {
  return prisma.post.findMany({
    include: {
      author: { select: { id: true, name: true } },
      _count: { select: { comments: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

async function main() {
  const alice = await prisma.user.create({
    data: { name: "Alice", email: `alice${Date.now()}@example.com` },
  });

  const post1 = await prisma.post.create({
    data: { title: "Prisma post 1", content: "...", userId: alice.id },
  });
  await prisma.post.create({
    data: { title: "Prisma post 2", content: "...", userId: alice.id },
  });

  await prisma.comment.createMany({
    data: [
      { postId: post1.id, userId: alice.id, content: "First!" },
      { postId: post1.id, userId: alice.id, content: "Second!" },
    ],
  });

  const posts = await getPostsWithAuthorAndCommentCount();

  console.table(
    posts.map((post) => ({
      id: post.id,
      title: post.title,
      author: post.author.name,
      comments: post._count.comments,
    }))
  );
}

main()
  .catch((err) => console.log("Error:", err.message))
  .finally(() => prisma.$disconnect());
