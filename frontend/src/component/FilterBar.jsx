import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

function FilterBar({ filter, setFilter }) {
  return (
    <FormControl fullWidth sx={{ mb: 3 }}>
      <InputLabel>
        Filter Notifications
      </InputLabel>

      <Select
        value={filter}
        label="Filter Notifications"
        onChange={(e) =>
          setFilter(e.target.value)
        }
      >
        <MenuItem value="">
          All
        </MenuItem>

        <MenuItem value="Placement">
          Placement
        </MenuItem>

        <MenuItem value="Result">
          Result
        </MenuItem>

        <MenuItem value="Event">
          Event
        </MenuItem>
      </Select>
    </FormControl>
  );
}

export default FilterBar;