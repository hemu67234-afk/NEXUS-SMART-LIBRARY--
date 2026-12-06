import { useEffect, useState } from "react";

import {
  Users,
  Search,
  Plus,
  UserRound,
  Mail,
  Phone,
  Trash2,
  X
} from "lucide-react";

const STORAGE_KEY = "nexus_members";

function Members() {
  const [members, setMembers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  }, [members]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleAddMember = (event) => {
    event.preventDefault();

    const newMember = {
      id: `MEM-${Date.now()}`,
      ...formData,
      joinedAt: new Date().toISOString()
    };

    setMembers((previous) => [newMember, ...previous]);

    setFormData({
      name: "",
      email: "",
      phone: ""
    });

    setShowForm(false);
  };

  const handleDeleteMember = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this member?"
    );

    if (!confirmed) return;

    setMembers((previous) =>
      previous.filter((member) => member.id !== id)
    );
  };

  const filteredMembers = members.filter((member) => {
    const search = searchTerm.toLowerCase();

    return (
      member.name.toLowerCase().includes(search) ||
      member.email.toLowerCase().includes(search) ||
      member.phone.includes(search)
    );
  });

  return (
    <div className="members-page">
      <div className="page-heading">
        <div>
          <h1>Library Members</h1>
          <p>Register and manage library members.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add Member
        </button>
      </div>

      <div className="members-summary">
        <div className="stat-card">
          <div className="stat-icon blue">
            <Users size={23} />
          </div>

          <div className="stat-information">
            <p>Total Members</p>
            <h2>{members.length}</h2>
            <span>Registered members</span>
          </div>
        </div>
      </div>

      <div className="members-toolbar">
        <div className="books-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
      </div>

      {showForm && (
        <div className="member-form-container">
          <div className="member-form-heading">
            <h2>Register New Member</h2>

            <button
              className="navbar-icon"
              onClick={() => setShowForm(false)}
              type="button"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleAddMember}>
            <label>
              Full Name
              <input
                type="text"
                name="name"
                placeholder="Enter member name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </label>

            <div className="member-form-actions">
              <button
                type="button"
                className="filter-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button type="submit" className="primary-button">
                <Plus size={17} />
                Register Member
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="members-list">
        <div className="members-list-heading">
          <h2>Member Directory</h2>
          <span>{filteredMembers.length} members</span>
        </div>

        {filteredMembers.length > 0 ? (
          filteredMembers.map((member) => (
            <div className="member-card" key={member.id}>
              <div className="member-avatar">
                <UserRound size={23} />
              </div>

              <div className="member-information">
                <h3>{member.name}</h3>

                <p>
                  <Mail size={14} />
                  {member.email}
                </p>

                <p>
                  <Phone size={14} />
                  {member.phone}
                </p>
              </div>

              <button
                className="delete-member-button"
                onClick={() => handleDeleteMember(member.id)}
                title="Remove member"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        ) : (
          <div className="members-empty-state">
            <div className="empty-icon">
              <Users size={35} />
            </div>

            <h2>No members found</h2>

            <p>
              Register a new member or try a different search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Members;