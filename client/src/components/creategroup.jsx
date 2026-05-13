import { useState } from "react";
import axios from "axios";

export default function CreateGroup() {
  const [groupName, setGroupName] = useState("");

  const createGroup = async () => {
    await axios.post("/api/groups/create", {
      groupName,
      members: []
    });

    alert("Group Created");
  };

  return (
    <div>
      <input
        type="text"
        value={groupName}
        onChange={(e) => setGroupName(e.target.value)}
        placeholder="Group Name"
      />
      <button onClick={createGroup}>Create Group</button>
    </div>
  );
}