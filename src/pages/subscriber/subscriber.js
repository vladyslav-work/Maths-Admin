import { Helmet } from 'react-helmet-async';
import { useState, useEffect } from 'react';
// @mui
import {
  Card,
  Stack,
  Container,
  Typography,
} from '@mui/material';
import axios from 'axios';
// components
// sections
// mock
import { API_URL } from '../../api';
import Grid from '@mui/material/Grid';
// import { async } from 'q';
// ----------------------------------------------------------------------


// ----------------------------------------------------------------------




export default function Subscriber() {
  const [timetable, setJoinCources] = useState([]);
  const [plus, setPlus] = useState(0);

  // const deletetimetable = (id) => {
  //   axios.delete(`${API_URL}/api/timetable/${id}`).then(
  //     () => setPlus(plus + 1),
  //     setOpen(false),
  //     axios
  //       .get(`${API_URL}/api/timetable/`)
  //       .then((res) => setJoinCources(res.data))
  //       .catch((error) => console.log(error))
  //   );
  // };

  useEffect(() => {
    axios
      .get(`${API_URL}/api/join-courses`)
      .then((res) => {
        setJoinCources(res.data);
      })
      .catch((error) => console.log(error));
  }, [plus]);


  return (
    <>
      <Helmet>
        <title> Payments | English Teacher </title>
      </Helmet>

      <Container>
        <Stack className="stacky">
          <Typography variant="h4" gutterBottom sx={{ fontFamily: 'Open Sans', fontWeight: '600' }}>
            Payments List
          </Typography>

        </Stack>
        <Grid container spacing={{ xs: 2, md: 2 }} columns={{ xs: 4, sm: 8, md: 12 }}>
          {timetable.map((x, index) => (
            <Grid item xs={2} sm={4} md={6} key={index}>
              <Card sx={{ borderRadius: '12px', padding: "20px" }}>
                <div className='subsriber-list'>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2}>
                    <Typography variant="h5" component="h2" sx={{ fontFamily: 'Open Sans', fontWeight: '700' }}>
                      {x.course_name}
                    </Typography>
                  </Stack>
                  {/* <Typography variant="h6" component="h2">
                    <span>Course name:</span>
                  </Typography> */}
                  <Typography variant="h6" component="h2">
                    <span>Parent's name:</span> {x.parent_name}
                  </Typography>
                  <Typography variant="h6" component="h2">
                    <span>Parents' email:</span> {x.parent_email}
                  </Typography>
                  <Typography variant="h6" component="h2">
                    <span>Child's full name:</span> {x.childfull_name}
                  </Typography>
                  <Typography variant="h6" component="h2">
                    <span>Year group :</span>   {x.your_group}
                  </Typography>
                  <Typography variant="h6" component="h2">
                    <span>School name:</span>  {x.shool_name}
                  </Typography>
                  <Typography variant="h6" component="h2">
                    <span>Plan:</span>  {x.plan_price}
                  </Typography>
                </div>

              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}

