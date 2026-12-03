import { useNavigate } from "react-router";
import { useState, useEffect } from "react";

export const useLoaderData = (url) => {
  const [data, setData] = useState();
  const navigate = useNavigate();
  try {
    // apiClient
    //   .get(url)
    //   .then((res) => res.json())
    //   .then((data) => setData(data));
  } catch (e) {
    navigate("/");
  }
  useEffect(() => {
    return setData([
      {
        templateId: 359592,
        templateName: "Thông báo cảm ơn khách mời",
        createdTime: 0,
        status: "ENABLE",
        createdTime: "121324134"
      }
    ]);
  }, []);
  return data;
};
