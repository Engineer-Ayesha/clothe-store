const API_URL = "https://datasets-server.huggingface.co/rows";
let productsPromise = null;
export function getFashionProducts() {
  if (productsPromise) return productsPromise;
  productsPromise = loadFashionProducts();
  return productsPromise;
}
async function loadFashionProducts() {
  try {
    const requests = Array.from({ length: 20 }, (_, index) => {
      const offset = index * 100;
      const url =
        `${API_URL}?dataset=mecha2019%2Ffashion-product-images-small` +
        `&config=default&split=train&offset=${offset}&length=100`;
      return fetch(url).then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch fashion products.");
        }
        return response.json();
      });
    });
    const responses = await Promise.all(requests);
    const allProducts = responses.flatMap((response) =>
      response.rows.map((item) => item.row),
    );
    // Only clothing products are allowed.
    const formattedProducts = allProducts
      .filter(
        (item) =>
          item.masterCategory?.toLowerCase() === "apparel" &&
          item.image &&
          item.productDisplayName,
      )
      .map((item) => ({
        id: `fashion-${item.id}`,
        name: item.productDisplayName,
        category: item.gender,
        price: Number(20 + (Number(item.id) % 80)),
        image: String(item.image).replace("http://", "https://"),
        tag: "COLLECTION",
      }));
    const men = formattedProducts.filter(
      (item) => item.category?.toLowerCase() === "men",
    );
    const women = formattedProducts.filter(
      (item) => item.category?.toLowerCase() === "women",
    );
    const kids = formattedProducts.filter((item) =>
      ["boys", "girls"].includes(item.category?.toLowerCase()),
    );
    return { men, women, kids };
  } catch (error) {
    productsPromise = null;
    throw error;
  }
}
