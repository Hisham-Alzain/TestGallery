import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

import { CardStatsVerticalProps } from "src/@core/components/card-statistics/types";

const CardStatsVertical = (props: CardStatsVerticalProps) => {
    const { title, color, icon, stats } = props;

    return (
        <Card>
            <CardContent>
                <Box
                    sx={{
                        display: "flex",
                        marginBottom: 5.5,
                        alignItems: "flex-start",
                        justifyContent: "space-between"
                    }}
                >
                    <Avatar sx={{ boxShadow: 3, marginRight: 4, color: "common.white", backgroundColor: color }}>
                        {icon}
                    </Avatar>
                </Box>
                <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }} aria-label={"Hello philib"}>
                    {title}
                </Typography>
                <Box
                    sx={{
                        marginTop: 1.5,
                        display: "flex",
                        flexWrap: "wrap",
                        marginBottom: 1.5,
                        alignItems: "flex-start"
                    }}
                >
                    <Typography variant='h6' sx={{ mr: 2 }}>
                        {stats}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};

export default CardStatsVertical;

CardStatsVertical.defaultProps = {
    color: "primary",
    trend: "positive"
};
