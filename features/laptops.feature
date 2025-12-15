Feature: View laptop details on Demoblaze
  As a user
  I want to open the Laptops category and view a product

  Scenario: Open first laptop and check product details
    Given I open the demoblaze homepage
    When I go to Laptops category
    And I click the first laptop
    Then I should see the product name matches the clicked laptop
    And I take a screenshot
