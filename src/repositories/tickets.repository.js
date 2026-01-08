import TicketsDAO from "../dao/tickets.dao.js";

export default class TicketsRepository {
  constructor() {
    this.dao = new TicketsDAO();
  }

  createTicket(ticketData) {
    return this.dao.create(ticketData);
  }
}
