ALTER TABLE demo_requests ADD CONSTRAINT demo_requests_limits CHECK (
  char_length(full_name) BETWEEN 2 AND 120 AND char_length(organization) BETWEEN 2 AND 160
  AND char_length(email) <= 254 AND char_length(phone) <= 40
  AND coalesce(char_length(message), 0) <= 3000
) NOT VALID;
