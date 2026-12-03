import PropTypes from "prop-types";
import { Box, Chip, Grid, Stack, Tooltip, Typography } from "@mui/material";
import MainCard from "@/components/MainCard";
import React from "react";
import InfoIcon from "@mui/icons-material/Info";

const NumberCard = ({ title, count, titleTooltip }) => (
  <MainCard contentSX={{ p: 2.25 }}>
    <Stack spacing={0.5}>
      <Typography variant="h6" color="textSecondary" style={{ marginBottom: "10px" }}>
        {title}
        <Tooltip
          sx={{ position: "relative", top: "5px", marginLeft: "10px" }}
          color="textSecondary"
          title={titleTooltip ? titleTooltip : title}
        >
          <InfoIcon fontSize="small" />
        </Tooltip>
      </Typography>

      <Grid container alignItems="center">
        <Grid item>
          <Typography variant="h4" color="inherit">
            {count}
          </Typography>
        </Grid>
      </Grid>
    </Stack>
  </MainCard>
);

NumberCard.propTypes = {
  color: PropTypes.string,
  title: PropTypes.string,
  titleTooltip: PropTypes.string,
  count: PropTypes.string,
  percentage: PropTypes.number,
  extra: PropTypes.oneOfType([PropTypes.node, PropTypes.string])
};

NumberCard.defaultProps = {
  color: "primary"
};

export default NumberCard;
