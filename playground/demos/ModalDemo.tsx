import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import { Modal, Button, Text, Stack, Field, Input, MultiSelect, Alert } from "@miguelraposo/fox-ui";

export default function ModalDemo() {
  const [openBasic, setOpenBasic] = useState(false);
  const [openMandateModal, setOpenMandateModal] = useState(false);
  const [openCreateUserModal, setOpenCreateUserModal] = useState(false);

  const [users, setUsers] = useState<string[]>([
    "Student 1 (ist100001)",
    "Student 2 (ist100002)",
    "Student 3 (ist100003)",
  ]);
  const [selectedUser, setSelectedUser] = useState<string>("Student 1 (ist100001)");
  const [selectedDept, setSelectedDept] = useState<string>("Dev-Team");
  const [selectedRole, setSelectedRole] = useState<string>("Coordenador");
  const [newName, setNewName] = useState("");
  const [newIstId, setNewIstId] = useState("");
  const [newCourses, setNewCourses] = useState<string[]>(["MEIC-T"]);

  const handleCloseCreateUserModal = () => {
    setNewName("");
    setNewIstId("");
    setOpenCreateUserModal(false);
  };

  const handleCreateUser = () => {
    if (!newName.trim() || !newIstId.trim()) {
      Alert.error("Please fill in name and handle to create a user.", { closeLabel: "Close" });
      return;
    }
    const label = `${newName.trim()} (${newIstId.trim()})`;
    setUsers((prev) => [...prev, label]);
    setSelectedUser(label);
    Alert.success(`User ${label} created successfully!`, { closeLabel: "Close" });
    setNewName("");
    setNewIstId("");
    setOpenCreateUserModal(false);
  };

  return (
    <>
      <PageHeader
        title="Modal"
        description="A dialog component that blocks interaction with the rest of the page, supporting native stacking and drawer management on mobile."
      />

      <DemoCard
        title="Multi-Modal & Stacking Test Bed (Management Flow)"
        description="Simulates the management console flow with nested sub-modals, mobile select drawers, and toasts rendering on top of modals.">
        <Stack direction="row" gap="md" wrap>
          <Button variant="solid" color="primary" onClick={() => setOpenMandateModal(true)}>
            Adicionar Mandato (Abrir Modal Principal)
          </Button>
        </Stack>

        <Modal
          open={openMandateModal}
          onClose={() => setOpenMandateModal(false)}
          closeLabel="Close"
          size="lg">
          <Modal.Header
            title="Assign Role"
            subtitle="Assign a role and team to a member"
            closeLabel="Close"
            onClose={() => setOpenMandateModal(false)}
          />
          <Modal.Body>
            <Stack gap="lg">
              <Field label="Member">
                <MultiSelect
                  availableItems={users}
                  selectedItem={selectedUser}
                  onSelect={(user) => setSelectedUser(user as string)}
                  multiSelect={false}
                  placeholder="Select or create a member..."
                  createLabel="Create new user"
                  labels={{
                    placeholder: "Select or create a member...",
                    searchPlaceholder: "Search members...",
                    clearSearch: "Clear",
                    closeLabel: "Close",
                    toggleOptions: "Toggle options",
                    mobileDrawerTitle: "Member",
                    empty: "No members found",
                  }}
                  onItemCreate={(query) => {
                    setNewIstId(query);
                    setOpenCreateUserModal(true);
                  }}
                />
              </Field>

              <Field label="Department">
                <MultiSelect
                  availableItems={["Engineering", "Design", "Product", "Operations"]}
                  selectedItem={selectedDept}
                  onSelect={(dept) => setSelectedDept(dept as string)}
                  multiSelect={false}
                  placeholder="Select department..."
                  labels={{
                    placeholder: "Select department...",
                    searchPlaceholder: "Search departments...",
                    clearSearch: "Clear",
                    closeLabel: "Close",
                    toggleOptions: "Toggle options",
                    mobileDrawerTitle: "Department",
                    empty: "No departments found",
                  }}
                />
              </Field>

              <Field label="Role">
                <MultiSelect
                  availableItems={["Lead", "Contributor", "Reviewer", "Admin"]}
                  selectedItem={selectedRole}
                  onSelect={(role) => setSelectedRole(role as string)}
                  multiSelect={false}
                  placeholder="Select role..."
                  labels={{
                    placeholder: "Select role...",
                    searchPlaceholder: "Search roles...",
                    clearSearch: "Clear",
                    closeLabel: "Close",
                    toggleOptions: "Toggle options",
                    mobileDrawerTitle: "Role",
                    empty: "No roles found",
                  }}
                />
              </Field>

              <Stack direction="row" gap="sm" wrap>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => Alert.info("Info notification inside modal!", { closeLabel: "Close" })}>
                  Test Modal Alert
                </Button>
                <Button variant="outline" size="sm" onClick={() => setOpenCreateUserModal(true)}>
                  Open Sub-Modal
                </Button>
              </Stack>
            </Stack>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setOpenMandateModal(false)}>
              Cancel
            </Button>
            <Button
              variant="solid"
              color="primary"
              onClick={() => {
                Alert.success(`Saved role for ${selectedUser} in ${selectedDept}!`, {
                  closeLabel: "Close",
                });
                setOpenMandateModal(false);
              }}>
              Save Assignment
            </Button>
          </Modal.Footer>
        </Modal>

        <Modal
          open={openCreateUserModal}
          onClose={handleCloseCreateUserModal}
          closeLabel="Close"
          size="md">
          <Modal.Header
            title="Create New User"
            subtitle="Register a new team member"
            closeLabel="Close"
            onClose={handleCloseCreateUserModal}
          />
          <Modal.Body>
            <Stack gap="md">
              <Field label="Full Name">
                <Input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Alice Silva"
                />
              </Field>

              <Field label="Handle">
                <Input
                  value={newIstId}
                  onChange={(e) => setNewIstId(e.target.value)}
                  placeholder="e.g. @alice"
                />
              </Field>

              <Field label="Tracks">
                <MultiSelect
                  availableItems={["Frontend", "Backend", "Design", "Infra"]}
                  selectedItems={newCourses}
                  onChange={setNewCourses}
                  placeholder="Select tracks..."
                  labels={{
                    placeholder: "Select tracks...",
                    searchPlaceholder: "Search tracks...",
                    clearSearch: "Clear",
                    closeLabel: "Close",
                    toggleOptions: "Toggle options",
                    mobileDrawerTitle: "Tracks",
                    empty: "No tracks found",
                  }}
                />
              </Field>
            </Stack>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={handleCloseCreateUserModal}>
              Cancel
            </Button>
            <Button variant="solid" color="primary" onClick={handleCreateUser}>
              Create & Select
            </Button>
          </Modal.Footer>
        </Modal>
      </DemoCard>

      <DemoCard
        title="Compound Modal with Sizes"
        description="Modal with compound slots (Header, Body, Footer) and responsive sizing.">
        <Stack direction="row" gap="md" wrap>
          <Button variant="outline" onClick={() => setOpenBasic(true)}>
            Open Basic Modal
          </Button>
        </Stack>

        <Modal
          open={openBasic}
          onClose={() => setOpenBasic(false)}
          closeLabel="Close"
          size="lg">
          <Modal.Header
            title="Workspace Settings"
            subtitle="Configuration and access controls"
            closeLabel="Close"
            onClose={() => setOpenBasic(false)}
          />
          <Modal.Body>
            <Text>
              Modal supports compound slots (Header, Body, Footer) and preset sizes (sm, md, lg,
              xl, full, auto).
            </Text>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setOpenBasic(false)}>
              Close
            </Button>
            <Button variant="solid" color="primary" onClick={() => setOpenBasic(false)}>
              Confirm
            </Button>
          </Modal.Footer>
        </Modal>
      </DemoCard>
    </>
  );
}
