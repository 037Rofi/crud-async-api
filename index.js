import { getAllPosts, getPostById, createPost, updatePost, deletePost } from "./api.js";

async function main() {
  try {
    const posts = await getAllPosts();
    console.log("READ semua:", posts.length, "data");

    const post = await getPostById(1);
    console.log("READ satu:", post.title);

    const baru = await createPost({ title: "Belajar async", body: "Isi artikel", userId: 1 });
    console.log("CREATE:", baru);

    const diubah = await updatePost(1, { title: "Judul diubah", body: "Isi baru", userId: 1 });
    console.log("UPDATE:", diubah);

    await deletePost(1);
    console.log("DELETE: berhasil");

    const [a, b, c] = await Promise.all([getPostById(1), getPostById(2), getPostById(3)]);
    console.log("PARALEL:", a.id, b.id, c.id);
  } catch (err) {
    console.error("Terjadi error:", err.message);
  }
}

main();