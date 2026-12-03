import * as React from "react";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useState } from "react";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { useTranslation } from "react-i18next";
import { Pagination } from "@mui/material";
import { useEffect } from "react";

const BasicPaginate = ({ totalPage, page, setPage }) => {
  const { t } = useTranslation();
  const urlParams = new URLSearchParams(window.location.search);

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
    urlParams.set("page", newPage);
    window.history.pushState({}, "", `${window.location.pathname}?${urlParams.toString()}`);
  };

  useEffect(() => {
    let initPage = urlParams.get("page");
    if (!parseInt(initPage)) {
      initPage = 1;
    }
    setPage(parseInt(initPage));
    urlParams.set("page", initPage);
    window.history.pushState({}, "", `${window.location.pathname}?${urlParams.toString()}`);
  }, []);

  return <Pagination spacing variant="outlined" count={totalPage} page={page} onChange={handlePageChange} color="primary" />;
};

export default BasicPaginate;
