import { useEffect, useState, type FC } from "react";
import { useQuery } from "@tanstack/react-query";
import { API_URL } from "../utils/constants";
import type { ProductData } from "../utils/types";
import styles from "./HomePage.module.css";

const fetchProducts = async (): Promise<ProductData[]> => {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) throw new Error("Network response was not ok");
  return res.json();
};

const HomePage: FC = () => {
  const [searchtext, setSearchText] = useState("");
  const { data, error, isLoading } = useQuery<Array<ProductData>, Error>({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  useEffect(() => {
    console.log("Component mounted or updated");
  }, []);

  if (error) {
    return <>Page has error!</>;
  }
  return (
    <>
      {isLoading ? (
        "Loading...."
      ) : (
        <>
          <input
            className={styles.search}
            placeholder="Search..."
            type="text"
            name="search"
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          ></input>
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
              {data
                ?.filter((item) =>
                  item.title.toLowerCase().includes(searchtext.toLowerCase())
                )
                .map((item) => {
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
