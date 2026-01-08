import TicketModel from "../models/ticket.js";

export default class TicketsDAO {
  async create(ticketData) {
    return await TicketModel.create(ticketData);
  }
}
