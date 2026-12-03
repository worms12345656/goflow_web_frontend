import React, { useEffect, useRef, useState } from "react";
import { TextField } from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import DisabledByDefaultIcon from "@mui/icons-material/DisabledByDefault";
import Box from "@mui/material/Box";
import { useTranslation } from "react-i18next";
import { getTagColor } from "../../pages/planner/util";
import { isMacBook } from "../../js/core/Device";

/**
 * desc: TagInput component for form.
 * @param object: main object contains tags field
 * @param objectTags
 * @param containerTags
 * @param handleSaveNewTags - add new tags to container
 * @returns {*}
 * @constructor
 */
const TagInput = ({ objectTags, setObjectTags, containerTags, handleSaveNewTags }) => {
  const { t } = useTranslation();
  const [selectedTag, setSelectedTag] = useState({});
  const [inputTag, setInputTag] = useState("");

  const handleSelectTag = (event, newValue) => {
    setSelectedTag(newValue ? newValue : {});
  };

  const handleCreateTag = () => {
    const checkExist = containerTags.find((tag) => tag.label === inputTag);
    if (inputTag.trim() !== "" && checkExist === undefined) {
      handleSaveNewTags(inputTag);
      setInputTag("");
    }
  };

  useEffect(() => {
    // if select new tag then check to add tag to object
    const checkExist = objectTags.find((tag) => tag.label === selectedTag.label);
    if (selectedTag.label && selectedTag.label.trim() !== "" && checkExist === undefined) {
      console.log(selectedTag);
      setObjectTags((prevTags) => [...prevTags, selectedTag]);
      setSelectedTag({});
    }

    console.log(objectTags);
  }, [selectedTag]);

  const handleDeleteTag = (tagToDelete) => {
    setObjectTags((prevTags) => prevTags.filter((tag) => tag.label !== tagToDelete.label));
  };

  return (
    <Box>
      {objectTags.map((tag, index) => (
        <Chip
          key={index}
          label={tag.label}
          color={getTagColor(tag, containerTags)}
          // avatar={<Avatar color={getTagColor(index)}>{getTagLabel()}</Avatar>}
          onDelete={() => handleDeleteTag(tag)}
          style={{ marginRight: "4px", marginBottom: "5px" }}
          deleteIcon={<DisabledByDefaultIcon fontSize="2px" />}
          size="medium"
        />
      ))}

      <Autocomplete
        sx={{ marginTop: objectTags.length > 0 ? "10px" : 0 }}
        id="tag-input"
        onChange={handleSelectTag}
        options={containerTags}
        size="small"
        inputValue={inputTag}
        onInputChange={(event, newInputValue) => setInputTag(newInputValue)}
        renderInput={(params) => (
          <>
            <TextField
              {...params}
              placeholder={t("Enter tag")}
              label={t("Press Ctrl or ⌘ to create new tag")}
              variant="outlined"
              onKeyDown={(event) => {
                if ((isMacBook() && event.metaKey) || event.ctrlKey) {
                  event.preventDefault();
                  handleCreateTag();
                }
              }}
            />
          </>
        )}
        noOptionsText={t("Press Ctrl or ⌘ to create new tag")}
      />
    </Box>
  );
};

export default TagInput;
