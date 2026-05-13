import { useEffect, useState } from "react";
import axios from "axios";

export default function GroupList({ setSelectedGroup }) {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    axios.get("/api/groups/my-groups").then((res) => {
      setGroups(res.data);
    });
  }, []);

  return (
    <div>
      {groups.map((group) => (
        <div
          key={group._id}
          onClick={() => setSelectedGroup(group)}
        >
          {group.groupName}
        </div>
      ))}
    </div>
  );
}