import { Grid, GridItem, Show } from "@chakra-ui/react";
import NavBar from "./components/NavBar";
import GameGrid from "./components/GameGrid";
import GenreList from "./components/GenreList";

const App = () => {
  return (
    <Grid
      templateAreas={{
        base: `"nav" "game"`,
        lg: `"nav nav" "genre game"`,
      }}
      templateColumns={{
        base: "1fr",
        lg: "200px 1fr",
      }}
    >
      <GridItem area="nav">
        <NavBar />
      </GridItem>
      <Show above="lg">
        <GridItem area="genre" paddingX={5}>
          <GenreList />
        </GridItem>
      </Show>
      <GridItem area="game">
        <GameGrid />
      </GridItem>
    </Grid>
  );
};

export default App;
