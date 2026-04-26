import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function InfoBox({ info }) {

    const INIT_URL = "https://images.unsplash.com/photo-1663576556572-2cb38ce27587?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGR1c3R5JTIwd2hlYXRoZXJ8ZW58MHx8MHx8fDA%3D";

    const HOT_URL = "https://images.unsplash.com/photo-1663576556572-2cb38ce27587?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGR1c3R5JTIwd2hlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    const COLD_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    const RAIN_URL = "https://images.unsplash.com/photo-1663576556572-2cb38ce27587?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGR1c3R5JTIwd2hlYXRoZXJ8ZW58MHx8MHx8fDA%3D";

    return (
        <div className="InfoBox" style={{ textAlign: "center" }}>
            <h1>Weather Information</h1>

            <div className="cardContainer" style={{ display: "flex", justifyContent: "center" }}>
                <Card sx={{ maxWidth: 345 }} style={{ textAlign: "center" }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={info.humidity > 80 ? RAIN_URL : (info.temp > 15 ? HOT_URL : COLD_URL)}
                        title="green iguana"
                        />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                            <p>Temperature: {info.temp}°C</p>
                            <p>Minimum Temperature: {info.tempMin}°C</p>
                            <p>Maximum Temperature: {info.tempMax}°C</p>
                            <p>Humidity: {info.humidity}%</p>
                            <p>Weather: {info.weather}</p>
                            <p>The Weather feels like: {info.feelsLike}°C</p>
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}


