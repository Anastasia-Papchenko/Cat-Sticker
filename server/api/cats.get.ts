type CatJson = { id?: string; _id?: string };

export default defineEventHandler(async () => {
  const results = await Promise.all(
    Array.from({ length: 3 }).map(() =>
      $fetch<CatJson>('https://cataas.com/cat?json=true', {
        headers: { accept: 'application/json' }
      }).catch(() => ({} as CatJson))
    )
  );

  const urls = results.map((r, i) => {
    const catId = r.id || r._id;
    if (catId) {
      return `https://cataas.com/cat/${catId}?width=600&height=400`;
    }
    return `https://cataas.com/cat?${Date.now()}_${i}`;
  });

  return urls;
});
