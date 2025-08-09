import { Grid, GridItem, useBreakpointValue } from "@chakra-ui/react";
import NavBar from "./components/NavBar";

const App = () => {
  const showSidebar = useBreakpointValue({ base: false, lg: true });

  return (
    <Grid
      templateAreas={{
        base: `"nav" "main"`,
        lg: `"nav nav" "aside main"`,
      }}
    >
      <GridItem area="nav">
        <NavBar />
      </GridItem>
      {showSidebar && (
        <GridItem area="aside" bg="green.500">
          Sidebar
        </GridItem>
      )}
      <GridItem area="main" bg="gray.200">
        Main Content
      </GridItem>
    </Grid>
  );
};

export default App;
