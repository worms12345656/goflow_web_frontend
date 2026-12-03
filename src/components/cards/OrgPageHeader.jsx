import {Typography} from '@mui/material';
import React from "react";
import {useSelector} from "react-redux";
import {useTranslation} from "react-i18next";

const OrgPageHeader = ({title, subTitle}) => {
	
	const {t} = useTranslation();
	
	return <>
		<Typography variant='h2' sx={{mb: 1, display: 'flex', justifyContent: 'center'}}>
			{t(title)}
		</Typography>
		
		<Typography variant='h4' color='secondary'
		            sx={{mx: 'auto', width: '75%', mb: 1, display: 'flex', justifyContent: 'center', fontWeight: 'light', textAlign: 'center'}}>
			{t(subTitle)}
		</Typography>
	</>;
};

export default OrgPageHeader;