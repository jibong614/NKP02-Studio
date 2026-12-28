namespace NKP02.SetupBuilder
{
    partial class Builder
    {
        private System.Windows.Forms.Button build;
        private System.Windows.Forms.Button open;
        private System.Windows.Forms.Label status;
        private System.Windows.Forms.TextBox log;

        private void InitializeComponent()
        {
            this.build = new System.Windows.Forms.Button();
            this.open = new System.Windows.Forms.Button();
            this.status = new System.Windows.Forms.Label();
            this.log = new System.Windows.Forms.TextBox();
            this.SuspendLayout();

            this.build.Location = new System.Drawing.Point(18, 18);
            this.build.Name = "build";
            this.build.Size = new System.Drawing.Size(190, 44);
            this.build.TabIndex = 0;
            this.build.Text = "설치 파일 만들기";
            this.build.UseVisualStyleBackColor = true;
            this.build.Click += new System.EventHandler(this.BuildClick);

            this.open.Location = new System.Drawing.Point(220, 18);
            this.open.Name = "open";
            this.open.Size = new System.Drawing.Size(170, 44);
            this.open.TabIndex = 1;
            this.open.Text = "결과 폴더 열기";
            this.open.UseVisualStyleBackColor = true;
            this.open.Click += new System.EventHandler(this.OpenClick);

            this.status.AutoSize = true;
            this.status.Location = new System.Drawing.Point(18, 80);
            this.status.Name = "status";
            this.status.Text = "현재 소스로 설치 파일을 만듭니다.";

            this.log.Anchor = System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Bottom
                | System.Windows.Forms.AnchorStyles.Left | System.Windows.Forms.AnchorStyles.Right;
            this.log.Location = new System.Drawing.Point(18, 115);
            this.log.Multiline = true;
            this.log.Name = "log";
            this.log.ReadOnly = true;
            this.log.ScrollBars = System.Windows.Forms.ScrollBars.Vertical;
            this.log.Size = new System.Drawing.Size(644, 217);
            this.log.TabIndex = 2;

            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.ClientSize = new System.Drawing.Size(680, 350);
            this.Controls.Add(this.build);
            this.Controls.Add(this.open);
            this.Controls.Add(this.status);
            this.Controls.Add(this.log);
            this.Font = new System.Drawing.Font("Malgun Gothic", 10F);
            this.MinimumSize = new System.Drawing.Size(480, 280);
            this.Name = "Builder";
            this.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen;
            this.Text = "NKP02 Studio · 설치 파일 제작";
            this.ResumeLayout(false);
            this.PerformLayout();
        }
    }
}
