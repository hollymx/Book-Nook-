import {
    Accordion, AccordionSummary, AccordionDetails, Autocomplete, TextField, MenuItem, Select, FormControl, InputLabel, 
    Slider, Chip, Box, Grid, Typography
} from '@mui/material';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SpiceRating from './SpiceRating';


const genres = ['Romance', 'Drama', 'Historical Fiction', 'Mystery', 'Sci-Fi', 'Thriller', 'Horror', 'Fantasy'];
const tropes = ['Friends To Lovers', 'Enemies To Lovers', 'Found Family', 'Morally Grey', 'Slow Burn', 'Fake Dating', 'Chosen One', 'Reluctant Hero', 'Forced Proximity', 'Forbidden Love'];

export default function FilterPanel({ filters, setFilters }) {
    const handleChange = (key, value) => {
        setFilters(prev => ({...prev, [key]: value}));
    }


// Generic function to update any filter by key using a functional state update where prev is the previous state.
// The ...prev is spread operator, making a copy of the prev object & includes the key:value pairs from the previous filter object. 
// The (key, value) allows the function to dynamically choose any of the key:value pairs to update. 
//  ({...prev, [key]: value})); => This creates a new object with all the properties from prev, but the one with name [key] gets updated or added.

const handleRemoveChip = (key, value) => {
    setFilters(prev => ({
        ...prev,
        [key]: prev[key].filter(item => item !== value)
    }));
};

// Used to remove a selected filter i.e specific genre or trope from the app's filter state when the user clicks the X on a filter chip.
// Functional state update. Prev is the previous filters state object.
// ...prev spreads all existing keys/values into the new state.
// [key]: updates the key that the chip belongs to.
// [key]: prev[key].filter(item => item !== value) = > filters the array at prev[key] to remove the selected item. 
// filter(item => item !== value)  => keeps only the items not equal to the value the user clicks. 

// The below wraps all filters in a styled container

return(
<Box sx={{ width: '100%', p:2}}>
    <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography>Genre</Typography>
        </AccordionSummary>
        <AccordionDetails>
            <Autocomplete
            multiple
            options={genres}
            value={filters.genres}
            onChange={(e, newValue) => handleChange('genres', newValue)}
            renderInput={(params) => <TextField {...params} label="Select Genres" />}
            />
        </AccordionDetails>
    </Accordion>

    <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography>Tropes</Typography>
        </AccordionSummary>
        <AccordionDetails>
            <Autocomplete
            multiple
            options={tropes}
            value={filters.tropes}
            onChange={(e, newValue) => handleChange('tropes', newValue)}
            renderInput={(params) => <TextField {...params} label="Select Tropes" />}
            />
        </AccordionDetails>
    </Accordion>

<Accordion>
    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <Typography>Spice Level</Typography>
    </AccordionSummary>
    <AccordionDetails>
        <SpiceRating
        level={filters.spice}
        onRate={(val) => handleChange('spice', val)}
        />
    </AccordionDetails>
</Accordion>

<Box sx={{mt:2}}>
<Typography variant="subtitle2">Active Filters:</Typography>
<Grid container spacing={1}>
    {filters.genres.map(g => (
        <Grid item key={g}>
            <Chip
            label={g}
            onDelete={() => handleRemoveChip('genres',g)}
            />
            </Grid>
    ))}

{filters.tropes.map(t => (
        <Grid item key={t}>
            <Chip
            label={t}
            onDelete={() => handleRemoveChip('tropes',t)}
            />
            </Grid>
    ))}

    {filters.spice > 0 && (
        <Grid item>
        <Chip
        label={`${filters.spice}`}
        onDelete={() => handleChange('spice', 0)}
        />
        </Grid>
    )}
</Grid>
</Box>
</Box>
)
}