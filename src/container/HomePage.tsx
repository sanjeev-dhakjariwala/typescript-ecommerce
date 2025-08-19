import { useEffect, useState, useRef, useMemo, useCallback, useReducer, useLayoutEffect, type FC } from "react";
import { useQuery } from "@tanstack/react-query";
import { API_URL } from "../utils/constants";
import type { ProductData } from "../utils/types";
import styles from "./HomePage.module.css";

const fetchProducts = async (): Promise<ProductData[]> => {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) throw new Error("Network response was not ok");
  return res.json();
};

// useReducer example
function counterReducer(state: number, action: { type: "inc" | "dec" }) {
  switch (action.type) {
    case "inc":
      return state + 1;
    case "dec":
      return state - 1;
    default:
      return state;
  }
}

const HomePage: FC = () => {
  // useState
  const [searchtext, setSearchText] = useState("");

  // useReducer
  const [count, dispatch] = useReducer(counterReducer, 0);

  // useRef
  const inputRef = useRef<HTMLInputElement>(null);

  // useQuery
  const { data, error, isLoading } = useQuery<Array<ProductData>, Error>({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  // useEffect
  useEffect(() => {
    console.log("Component mounted or updated");
  }, []);

  // useLayoutEffect
  useLayoutEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.backgroundColor = "#f9f9f9";
    }
  }, []);

  // useMemo
  const filteredData = useMemo(() => {
    return data?.filter((item) =>
      item.title.toLowerCase().includes(searchtext.toLowerCase())
    );
  }, [data, searchtext]);

  // useCallback
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
    console.log("Search text changed:", e.target.value);
  }, []);

  if (error) {
    return <>Page has error!</>;
  }
  return (
    <>
      {/* useReducer example */}
      <div style={{ marginBottom: "16px" }}>
        <button onClick={() => dispatch({ type: "dec" })}>-</button>
        <span style={{ margin: "0 8px" }}>Count: {count}</span>
        <button onClick={() => dispatch({ type: "inc" })}>+</button>
      </div>

      {isLoading ? (
        "Loading...."
      ) : (
        <>
          {/* useRef example */}
          <input
            ref={inputRef}
            className={styles.search}
            placeholder="Search..."
            type="text"
            name="search"
            value={searchtext}
            onChange={handleSearchChange}
          />
          <table className={styles.productTable}>
            <thead className={styles.tableHeader}>
              <tr>
                <th>Title</th>
                <th>Price</th>
                <th>Description</th>
                <th>Category</th>
                <th>Image</th>
              </tr>
            </thead>
            <tbody>
              {filteredData?.map((item) => {
                return (
                  <tr key={`${item?.title}${item?.id}`}>
                    <td>{item?.title}</td>
                    <td>{item?.price}</td>
                    <td>{item?.description}</td>
                    <td>{item.category}</td>
                    <td>
                      <img
                        className={styles.productImage}
                        src={`${item.image}`}
                        alt={item?.title}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </>
      )}
    </>
  );
};

export default HomePage;