import React, { useState, useEffect } from "react";
import Loader from "../components/Spinner";
import Product from "../components/Product";

const Home = () => {
  const API_URL = "https://fakestoreapi.com/products";
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);

  async function fetchProductData() {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.log("Error", error);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchProductData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 sm:px-8 lg:px-12 pt-28 pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white/5 border border-white/10 rounded-3xl px-6 py-6 shadow-[0_25px_60px_rgba(15,23,42,0.25)] backdrop-blur-xl">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Explore Products
            </h1>
            <p className="text-slate-300 mt-2 text-sm sm:text-base">
              Discover high-quality items curated for you
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-72 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
            <Loader />
          </div>
        ) : posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
            {posts.map((post) => (
              <div
                key={post.id}
                className="transition-transform duration-200 hover:-translate-y-1"
              >
                <Product key={post.id} post={post} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex justify-center items-center h-64 bg-white/10 rounded-3xl shadow-xl border border-white/10 text-white backdrop-blur-xl">
            <p className="text-slate-100 text-lg font-medium">
              No products found
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
