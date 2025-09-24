import { google } from 'googleapis';
import { JWT } from 'google-auth-library';

interface CalendarEvent {
  summary: string;
  description: string;
  startDateTime: string;
  endDateTime: string;
  attendeeEmail: string;
  attendeeName: string;
}

class GoogleCalendarService {
  private auth: JWT | null = null;
  private calendar;
  private isInitialized = false;

  constructor() {
    // Initialize with a default calendar instance that will be updated in initialize()
    this.calendar = google.calendar({ version: 'v3' });
  }

  /**
   * Create a calendar event for a demo booking
   */
  async createDemoEvent(eventData: CalendarEvent): Promise<string | null> {
    // Skip calendar creation if service is not initialized
    if (!this.isInitialized || !this.auth) {
      console.log('Google Calendar service not initialized, skipping calendar event creation');
      return null;
    }

    try {
      // Extract contact info for better event creation (opportunistic)
      const contact = this.extractContactFromNotes(eventData.description);
      
      if (!contact?.email && !eventData.attendeeEmail) {
        console.log('No valid email found in either contact parsing or eventData for calendar event creation');
        return null;
      }

      // Calculate end time based on demo type
      const startTime = new Date(eventData.startDateTime);
      const endTime = new Date(eventData.endDateTime);

      const event = {
        summary: eventData.summary,
        description: eventData.description,
        start: {
          dateTime: startTime.toISOString(),
          timeZone: 'America/Sao_Paulo',
        },
        end: {
          dateTime: endTime.toISOString(),
          timeZone: 'America/Sao_Paulo',
        },
        attendees: [
          {
            email: contact?.email || eventData.attendeeEmail,
            displayName: contact?.name || eventData.attendeeName,
          },
        ],
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'email', minutes: 24 * 60 }, // 24 hours before
            { method: 'popup', minutes: 30 }, // 30 minutes before
          ],
        },
        conferenceData: {
          createRequest: {
            requestId: `demo-${Date.now()}`,
            conferenceSolutionKey: {
              type: 'hangoutsMeet'
            }
          }
        }
      };

      console.log('Creating calendar event:', JSON.stringify(event, null, 2));

      const response = await this.calendar.events.insert({
        calendarId: 'primary',
        resource: event,
        conferenceDataVersion: 1,
        sendUpdates: 'all', // Send email invitations
      });

      if (response.data.id) {
        console.log('Calendar event created successfully:', response.data.id);
        return response.data.id;
      }

      return null;
    } catch (error: any) {
      console.error('Error creating calendar event:', error.message);
      
      // If it's an authentication error, we might need to set up proper OAuth
      if (error.code === 401) {
        console.error('Authentication failed. Please check Google Calendar API credentials and permissions.');
      }
      
      // Don't throw the error - we want demo booking to succeed even if calendar integration fails
      return null;
    }
  }

  /**
   * Extract contact information from demo notes
   * Expected format: "type - Contato: Nome (email, phone) - Company | Notes"
   */
  private extractContactFromNotes(notes: string): { name: string; email: string; phone: string; company: string } | null {
    // Updated regex to be more flexible
    const contactMatch = notes.match(/Contato:\s*([^(]+)\(([^,]+),?\s*([^)]*)\)\s*(?:-\s*([^|]+))?/i);
    
    if (!contactMatch) {
      console.log('Could not parse contact from notes format. Expected: "Contato: Nome (email, phone) - Company"');
      return null;
    }
    
    const [, name, email, phone, company = ''] = contactMatch;
    
    return {
      name: name?.trim() || '',
      email: email?.trim() || '',
      phone: phone?.trim() || '',
      company: company?.trim() || ''
    };
  }

  /**
   * Initialize Google Calendar service with service account authentication
   */
  async initialize() {
    try {
      // Check if we have the service account key
      const serviceAccountKey = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
      
      if (!serviceAccountKey) {
        console.log('Google Calendar service: GOOGLE_SERVICE_ACCOUNT_KEY not found, calendar integration disabled');
        return false;
      }

      // Parse the service account key
      const key = JSON.parse(serviceAccountKey);
      
      // Create JWT client for service account authentication
      this.auth = new google.auth.JWT({
        email: key.client_email,
        key: key.private_key,
        scopes: [
          'https://www.googleapis.com/auth/calendar',
          'https://www.googleapis.com/auth/calendar.events'
        ],
        // If you want to impersonate a specific user (domain-wide delegation)
        subject: process.env.GOOGLE_CALENDAR_DELEGATE
      });

      // Authenticate the JWT client
      await this.auth.authorize();

      // Update calendar instance with authenticated client
      this.calendar = google.calendar({ version: 'v3', auth: this.auth });
      
      this.isInitialized = true;
      console.log('Google Calendar service initialized successfully with service account');
      return true;
    } catch (error: any) {
      console.error('Failed to initialize Google Calendar service:', error.message);
      this.isInitialized = false;
      return false;
    }
  }
}

export const googleCalendarService = new GoogleCalendarService();