  Scenario: Filtro de busca de usuários
    Given que o usuário está na tela de usuários
    When ele digita "Maria" no campo de busca
    And pressiona a tecla "Enter"
    Then o sistema deve exibir apenas usuários cujo nome contenha "Maria"
