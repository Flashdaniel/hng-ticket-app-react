import React, { useState } from "react";
import styled from "@emotion/styled";
import { toast } from "react-toastify";

interface Ticket {
  id: string;
  title: string;
  description: string;
  status: "open" | "in_progress" | "closed";
  priority: "low" | "medium" | "high";
  createdAt: Date;
}

const PageContainer = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: var(--spacing-lg);
`;

const PageTitle = styled.h1`
  margin-bottom: var(--spacing-xl);
  color: var(--color-text);
`;

const ActionBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
`;

const Button = styled.button`
  background-color: var(--color-primary);
  color: white;
  padding: var(--spacing-sm) var(--spacing-lg);
  border: none;
  border-radius: var(--border-radius-md);
  cursor: pointer;
  transition: var(--transition-base);

  &:hover {
    opacity: 0.9;
  }
`;

const TicketGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--spacing-lg);
`;

const TicketCard = styled.div`
  background: white;
  padding: var(--spacing-lg);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
`;

const TicketTitle = styled.h3`
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
`;

const TicketDescription = styled.p`
  color: var(--color-text-light);
  margin-bottom: var(--spacing-md);
`;

const TicketMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: var(--spacing-md);
`;

const StatusTag = styled.span<{ status: string }>`
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-full);
  font-size: var(--font-size-sm);
  font-weight: 500;

  ${({ status }) => {
    switch (status) {
      case "open":
        return "background-color: var(--status-open); color: white;";
      case "in_progress":
        return "background-color: var(--status-in-progress); color: var(--color-text);";
      case "closed":
        return "background-color: var(--status-closed); color: white;";
      default:
        return "";
    }
  }}
`;

const PriorityTag = styled.span<{ priority: string }>`
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-full);
  font-size: var(--font-size-sm);
  font-weight: 500;

  ${({ priority }) => {
    switch (priority) {
      case "high":
        return "background-color: var(--color-error); color: white;";
      case "medium":
        return "background-color: var(--color-warning); color: var(--color-text);";
      case "low":
        return "background-color: var(--color-success); color: white;";
      default:
        return "";
    }
  }}
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  padding: var(--spacing-xl);
  border-radius: var(--border-radius-lg);
  width: 90%;
  max-width: 500px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
`;

const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
`;

const Label = styled.label`
  font-weight: 500;
`;

const Input = styled.input`
  padding: var(--spacing-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-base);

  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

const Select = styled.select`
  padding: var(--spacing-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-base);

  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

const TextArea = styled.textarea`
  padding: var(--spacing-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-base);
  resize: vertical;
  min-height: 100px;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
`;

const CancelButton = styled(Button)`
  background-color: var(--color-text-light);
`;

export const TicketManagement: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: "1",
      title: "Setup Development Environment",
      description: "Install and configure necessary tools for the project",
      status: "open",
      priority: "high",
      createdAt: new Date(),
    },
    // Add more mock tickets as needed
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "open",
    priority: "medium",
  });

  const handleCreateTicket = () => {
    setFormData({
      title: "",
      description: "",
      status: "open",
      priority: "medium",
    });
    setEditingTicket(null);
    setIsModalOpen(true);
  };

  const handleEditTicket = (ticket: Ticket) => {
    setFormData({
      title: ticket.title,
      description: ticket.description,
      status: ticket.status,
      priority: ticket.priority,
    });
    setEditingTicket(ticket);
    setIsModalOpen(true);
  };

  const handleDeleteTicket = (id: string) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      setTickets(tickets.filter((ticket) => ticket.id !== id));
      toast.success("Ticket deleted successfully");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Title is required");
      return;
    }

    if (editingTicket) {
      setTickets(
        tickets.map((ticket) =>
          ticket.id === editingTicket.id ? { ...ticket, ...formData } : ticket
        )
      );
      toast.success("Ticket updated successfully");
    } else {
      const newTicket: Ticket = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date(),
      };
      setTickets([...tickets, newTicket]);
      toast.success("Ticket created successfully");
    }

    setIsModalOpen(false);
  };

  return (
    <PageContainer>
      <PageTitle>Ticket Management</PageTitle>

      <ActionBar>
        <Button onClick={handleCreateTicket}>Create New Ticket</Button>
      </ActionBar>

      <TicketGrid>
        {tickets.map((ticket) => (
          <TicketCard key={ticket.id}>
            <TicketTitle>{ticket.title}</TicketTitle>
            <TicketDescription>{ticket.description}</TicketDescription>
            <TicketMeta>
              <StatusTag status={ticket.status}>
                {ticket.status.replace("_", " ")}
              </StatusTag>
              <PriorityTag priority={ticket.priority}>
                {ticket.priority}
              </PriorityTag>
            </TicketMeta>
            <ButtonGroup>
              <Button onClick={() => handleEditTicket(ticket)}>Edit</Button>
              <CancelButton onClick={() => handleDeleteTicket(ticket.id)}>
                Delete
              </CancelButton>
            </ButtonGroup>
          </TicketCard>
        ))}
      </TicketGrid>

      {isModalOpen && (
        <Modal onClick={() => setIsModalOpen(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <h2>{editingTicket ? "Edit Ticket" : "Create New Ticket"}</h2>
            <Form onSubmit={handleSubmit}>
              <FormField>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />
              </FormField>

              <FormField>
                <Label htmlFor="description">Description</Label>
                <TextArea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </FormField>

              <FormField>
                <Label htmlFor="status">Status</Label>
                <Select
                  id="status"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value as any })
                  }
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="closed">Closed</option>
                </Select>
              </FormField>

              <FormField>
                <Label htmlFor="priority">Priority</Label>
                <Select
                  id="priority"
                  value={formData.priority}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      priority: e.target.value as any,
                    })
                  }
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </Select>
              </FormField>

              <ButtonGroup>
                <Button type="submit">
                  {editingTicket ? "Save Changes" : "Create Ticket"}
                </Button>
                <CancelButton
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </CancelButton>
              </ButtonGroup>
            </Form>
          </ModalContent>
        </Modal>
      )}
    </PageContainer>
  );
};
