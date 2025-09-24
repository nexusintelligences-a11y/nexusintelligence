import Header from "@/components/Header";

export default function SobreNos() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />

      {/* Content */}
      <main className="luxury-gradient">
        <div className="max-w-4xl mx-auto px-8 pt-32 pb-20">
          
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-light mb-6">
              <span className="luxury-text">Sobre a</span> <span className="luxury-accent font-medium">Nexus Intelligence</span>
            </h1>
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
              Revolucionando a comunicação empresarial através da <span className="text-accent">inteligência artificial avançada</span>
            </p>
          </div>

          {/* Mission Section */}
          <section className="luxury-card p-8 rounded-xl mb-12">
            <h2 className="text-2xl font-medium mb-6 luxury-accent">Nossa Missão</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Transformar a maneira como empresas se comunicam com seus clientes, 
              fornecendo soluções de inteligência artificial que automatizam processos, 
              aumentam a eficiência e melhoram significativamente a experiência do cliente.
            </p>
          </section>

          {/* Story Section */}
          <section className="luxury-card p-8 rounded-xl mb-12">
            <h2 className="text-2xl font-medium mb-6 luxury-accent">Nossa História</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                A Nexus Intelligence nasceu da necessidade de resolver um problema comum: 
                empresas perdendo oportunidades de negócio por não conseguirem responder 
                seus clientes em tempo real.
              </p>
              <p>
                Nossa equipe de especialistas em IA e comunicação empresarial desenvolveu 
                uma plataforma que não apenas automatiza respostas, mas entende o contexto 
                e fornece soluções inteligentes para cada situação.
              </p>
              <p>
                Hoje, atendemos centenas de empresas que economizam milhares de horas 
                mensais e aumentaram suas taxas de conversão dramaticamente.
              </p>
            </div>
          </section>

          {/* Values Section */}
          <section className="luxury-card p-8 rounded-xl mb-12">
            <h2 className="text-2xl font-medium mb-8 luxury-accent">Nossos Valores</h2>
            <div className="grid md:grid-cols-2 gap-6">
              
              <div className="border border-border rounded-lg p-6">
                <div className="text-accent mb-4">
                  <i className="fas fa-lightbulb text-2xl"></i>
                </div>
                <h3 className="text-xl font-medium mb-3">Inovação</h3>
                <p className="text-muted-foreground">
                  Sempre na vanguarda da tecnologia, desenvolvendo soluções que antecipam 
                  as necessidades do mercado.
                </p>
              </div>

              <div className="border border-border rounded-lg p-6">
                <div className="text-accent mb-4">
                  <i className="fas fa-users text-2xl"></i>
                </div>
                <h3 className="text-xl font-medium mb-3">Foco no Cliente</h3>
                <p className="text-muted-foreground">
                  Cada decisão é tomada pensando no sucesso e satisfação dos nossos clientes.
                </p>
              </div>

              <div className="border border-border rounded-lg p-6">
                <div className="text-accent mb-4">
                  <i className="fas fa-shield-alt text-2xl"></i>
                </div>
                <h3 className="text-xl font-medium mb-3">Segurança</h3>
                <p className="text-muted-foreground">
                  Proteção máxima de dados e privacidade, seguindo os mais altos padrões 
                  de segurança da indústria.
                </p>
              </div>

              <div className="border border-border rounded-lg p-6">
                <div className="text-accent mb-4">
                  <i className="fas fa-rocket text-2xl"></i>
                </div>
                <h3 className="text-xl font-medium mb-3">Excelência</h3>
                <p className="text-muted-foreground">
                  Comprometimento com a qualidade em cada detalhe, desde o desenvolvimento 
                  até o atendimento.
                </p>
              </div>

            </div>
          </section>

          {/* Team Section */}
          <section className="luxury-card p-8 rounded-xl">
            <h2 className="text-2xl font-medium mb-6 luxury-accent">Nossa Equipe</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Somos uma equipe multidisciplinar de especialistas em IA, desenvolvimento, 
              design e negócios, unidos pela paixão de criar soluções que fazem a diferença.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="luxury-glass w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-brain text-2xl text-accent"></i>
                </div>
                <h4 className="font-medium mb-2">Especialistas em IA</h4>
                <p className="text-sm text-muted-foreground">
                  PhDs e especialistas com anos de experiência em machine learning
                </p>
              </div>

              <div className="text-center">
                <div className="luxury-glass w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-code text-2xl text-accent"></i>
                </div>
                <h4 className="font-medium mb-2">Desenvolvedores</h4>
                <p className="text-sm text-muted-foreground">
                  Engenheiros sênior especializados em sistemas escaláveis
                </p>
              </div>

              <div className="text-center">
                <div className="luxury-glass w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-chart-line text-2xl text-accent"></i>
                </div>
                <h4 className="font-medium mb-2">Estrategistas</h4>
                <p className="text-sm text-muted-foreground">
                  Experts em negócios digitais e otimização de processos
                </p>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}