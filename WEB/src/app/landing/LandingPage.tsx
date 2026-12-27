import { Container } from "@mui/material";
import InitialPAge from "./InitialPage";
import AllBlogsBanner from "../../features/blogs/AllBlogsBanner";
import AllSkills from "../../features/skills/AllSkills";


export default function LandingPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 5, md: 12 } }}>
        <InitialPAge/>
        <AllBlogsBanner/>
        <AllSkills/>
    </Container>
  );
}
